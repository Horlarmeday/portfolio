import { useEffect, useState } from "react";
import { githubDataFile } from "../data/github";

let pending;

function loadGithubData() {
  pending ??= fetch(`${import.meta.env.BASE_URL}${githubDataFile}`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  return pending;
}

export default function useGithubData() {
  const [state, setState] = useState({ status: "loading", data: null });

  useEffect(() => {
    let active = true;
    loadGithubData().then((data) => {
      if (active) setState({ status: data ? "ready" : "unavailable", data });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
