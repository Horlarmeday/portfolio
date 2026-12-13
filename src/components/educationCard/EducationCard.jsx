import { useContext } from "react";
import Reveal from "../reveal/Reveal";
import "./EducationCard.css";
import StyleContext from "../../contexts/StyleContext";

export default function EducationCard({ school }) {
  const { isDark } = useContext(StyleContext);
  return (
    <div>
      <Reveal from="left" distance="60px">
        <div className="education-card">
          <div className="education-card-left">
            <img
              className="education-roundedimg"
              src={school.logo}
              alt={school.schoolName}
            />
          </div>
          <div className="education-card-right">
            <h3 className="education-text-school">{school.schoolName}</h3>
            <div className="education-text-details">
              <h3
                className={
                  isDark
                    ? "dark-mode education-text-subHeader"
                    : "education-text-subHeader"
                }
              >
                {school.subHeader}
              </h3>
              <p
                className={`${isDark ? "dark-mode" : ""} education-text-duration`}
              >
                {school.duration}
              </p>
              {school.desc && (
                <p className="education-text-desc">{school.desc}</p>
              )}
              {school.descBullets?.length > 0 && (
                <div className="education-text-bullets">
                  <ul>
                    {school.descBullets.map((item) => (
                      <li key={item} className="subTitle">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal from="left" duration={2000} distance="100%">
        <div className="education-card-border"></div>
      </Reveal>
    </div>
  );
}
