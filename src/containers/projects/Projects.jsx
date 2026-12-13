import { useContext } from "react";
import "./Project.css";
import Button from "../../components/button/Button";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import { openSource, socialMediaLinks } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import useGithubData from "../../hooks/useGithubData";

export default function Projects() {
  const { isDark } = useContext(StyleContext);
  const { data } = useGithubData();
  const repos = data?.repos ?? [];

  if (!openSource.display || repos.length === 0) {
    return null;
  }
  return (
    <div className="main" id="opensource">
      <h2 className="project-title">Open Source Projects</h2>
      <div className="repo-cards-div-main">
        {repos.map((repo) => (
          <GithubRepoCard repo={repo} key={repo.id} isDark={isDark} />
        ))}
      </div>
      <Button
        text="More Projects"
        className="project-button"
        href={socialMediaLinks.github}
        newTab={true}
      />
    </div>
  );
}
