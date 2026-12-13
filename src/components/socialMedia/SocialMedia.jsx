import "./SocialMedia.css";
import { socialMediaLinks } from "../../portfolio";

const networks = [
  { key: "github", label: "GitHub", icon: "fab fa-github" },
  { key: "linkedin", label: "LinkedIn", icon: "fab fa-linkedin-in" },
  {
    key: "gmail",
    label: "Email",
    icon: "fas fa-envelope",
    className: "google",
    toHref: (value) => `mailto:${value}`,
  },
  { key: "gitlab", label: "GitLab", icon: "fab fa-gitlab" },
  {
    key: "stackoverflow",
    label: "Stack Overflow",
    icon: "fab fa-stack-overflow",
    className: "stack-overflow",
  },
  { key: "twitter", label: "X (Twitter)", icon: "fab fa-x-twitter" },
  { key: "facebook", label: "Facebook", icon: "fab fa-facebook-f" },
  { key: "instagram", label: "Instagram", icon: "fab fa-instagram" },
  { key: "medium", label: "Medium", icon: "fab fa-medium" },
];

export default function SocialMedia() {
  if (!socialMediaLinks.display) {
    return null;
  }
  return (
    <div className="social-media-div">
      {networks
        .filter((network) => socialMediaLinks[network.key])
        .map((network) => {
          const value = socialMediaLinks[network.key];
          return (
            <a
              key={network.key}
              href={network.toHref ? network.toHref(value) : value}
              className={`icon-button ${network.className ?? network.key}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={network.label}
              title={network.label}
            >
              <i className={network.icon} aria-hidden="true"></i>
              <span></span>
            </a>
          );
        })}
    </div>
  );
}
