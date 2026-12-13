import "./GithubProfileCard.css";
import SocialMedia from "../socialMedia/SocialMedia";
import Reveal from "../reveal/Reveal";
import { contactInfo } from "../../portfolio";

export default function GithubProfileCard({ prof }) {
  return (
    <Reveal>
      <div className="main" id="contact">
        <h2 className="prof-title">Reach Out to me!</h2>
        <div className="row">
          <div className="main-content-profile">
            <div className="blog-header">
              <p className="subTitle blog-subtitle">{contactInfo.subtitle}</p>
            </div>
            {prof.bio && <h2 className="bio-text">“{prof.bio}”</h2>}
            {prof.location && (
              <div className="location-div">
                <span className="desc-prof">
                  <svg
                    viewBox="0 0 12 16"
                    width="20"
                    height="18"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 0C2.69 0 0 2.5 0 5.5 0 10.02 6 16 6 16s6-5.98 6-10.5C12 2.5 9.31 0 6 0zm0 14.55C4.14 12.52 1 8.44 1 5.5 1 3.02 3.25 1 6 1c1.34 0 2.61.48 3.56 1.36.92.86 1.44 1.97 1.44 3.14 0 2.94-3.14 7.02-5 9.05zM8 5.5c0 1.11-.89 2-2 2-1.11 0-2-.89-2-2 0-1.11.89-2 2-2 1.11 0 2 .89 2 2z"
                    ></path>
                  </svg>
                  {prof.location}
                </span>
              </div>
            )}
            <div className="opp-div">
              <span className="desc-prof">
                Open for opportunities: {prof.hireable ? "Yes" : "No"}
              </span>
            </div>
            <div className="opp-div">
              <a
                className="desc-prof"
                href={`mailto:${contactInfo.emailAddress}`}
              >
                {contactInfo.emailAddress}
              </a>
            </div>
            <SocialMedia />
          </div>
          <div className="image-content-profile">
            <img
              src={prof.avatarUrl}
              alt={prof.name}
              className="profile-image"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
