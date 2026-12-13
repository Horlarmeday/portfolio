import { openSource } from "../../portfolio";
import Contact from "../contact/Contact";
import GithubProfileCard from "../../components/githubProfileCard/GithubProfileCard";
import useGithubData from "../../hooks/useGithubData";

export default function Profile() {
  const { data } = useGithubData();

  if (openSource.display && openSource.showGithubProfile && data?.profile) {
    return <GithubProfileCard prof={data.profile} />;
  }
  return <Contact />;
}
