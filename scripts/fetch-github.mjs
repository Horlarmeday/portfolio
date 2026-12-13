import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  githubUsername,
  githubDataFile,
  pinnedRepoLimit,
} from "../src/data/github.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "public", githubDataFile);
const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-build",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const log = (message) => process.stdout.write(`[fetch-github] ${message}\n`);

async function request(url, init = {}) {
  const response = await fetch(url, { ...init, headers });
  if (!response.ok) {
    throw new Error(`${init.method ?? "GET"} ${url} -> ${response.status}`);
  }
  return response.json();
}

async function fetchProfile() {
  const user = await request(
    `https://api.github.com/users/${encodeURIComponent(githubUsername)}`,
  );
  return {
    name: user.name ?? user.login,
    bio: user.bio ?? "",
    avatarUrl: user.avatar_url,
    location: user.location ?? "",
    hireable: user.hireable === true,
    url: user.html_url,
  };
}

async function fetchPinnedRepos() {
  const query = `query($login: String!, $first: Int!) {
    user(login: $login) {
      pinnedItems(first: $first, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            id name description url forkCount diskUsage
            stargazerCount
            primaryLanguage { name color }
          }
        }
      }
    }
  }`;
  const result = await request("https://api.github.com/graphql", {
    method: "POST",
    body: JSON.stringify({
      query,
      variables: { login: githubUsername, first: pinnedRepoLimit },
    }),
  });
  if (result.errors?.length) {
    throw new Error(result.errors.map((e) => e.message).join("; "));
  }
  return result.data.user.pinnedItems.nodes.map((repo) => ({
    id: repo.id,
    name: repo.name,
    description: repo.description ?? "",
    url: repo.url,
    forks: repo.forkCount,
    stars: repo.stargazerCount,
    sizeKb: repo.diskUsage ?? 0,
    language: repo.primaryLanguage,
  }));
}

async function fetchTopRepos() {
  const repos = await request(
    `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?per_page=100&type=owner&sort=updated`,
  );
  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        Date.parse(b.pushed_at) - Date.parse(a.pushed_at),
    )
    .slice(0, pinnedRepoLimit)
    .map((repo) => ({
      id: String(repo.id),
      name: repo.name,
      description: repo.description ?? "",
      url: repo.html_url,
      forks: repo.forks_count,
      stars: repo.stargazers_count,
      sizeKb: repo.size,
      language: repo.language ? { name: repo.language, color: null } : null,
    }));
}

async function main() {
  const profile = await fetchProfile();
  let repos;
  let repoSource;
  if (token) {
    try {
      repos = await fetchPinnedRepos();
      repoSource = "pinned";
    } catch (error) {
      log(`pinned repos unavailable (${error.message}); using top-starred`);
    }
  }
  if (!repos?.length) {
    repos = await fetchTopRepos();
    repoSource = "top-starred";
  }
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(
    outFile,
    JSON.stringify({ fetchedAt: new Date().toISOString(), profile, repos }),
  );
  log(`wrote ${repos.length} ${repoSource} repos and profile to ${outFile}`);
}

main().catch((error) => {
  log(`skipped: ${error.message}. GitHub sections will be hidden.`);
});
