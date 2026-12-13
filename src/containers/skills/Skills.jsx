import { useContext } from "react";
import "./Skills.css";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import Reveal from "../../components/reveal/Reveal";
import codingPerson from "../../assets/lottie/codingPerson.json?url";
import developerActivity from "../../assets/images/developerActivity.svg";
import { illustration, skillsSection } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Skills() {
  const { isDark } = useContext(StyleContext);
  if (!skillsSection.display) {
    return null;
  }
  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <div className="skills-main-div">
        <Reveal from="left" distance="60px">
          <div className="skills-image-div">
            {illustration.animated ? (
              <DisplayLottie
                src={codingPerson}
                aspectRatio="4 / 3"
                label="Developer coding"
              />
            ) : (
              <img alt="Man working" src={developerActivity} />
            )}
          </div>
        </Reveal>
        <Reveal from="right" distance="60px">
          <div className="skills-text-div">
            <h2
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              {skillsSection.title}
            </h2>
            <p
              className={
                isDark
                  ? "dark-mode subTitle skills-text-subtitle"
                  : "subTitle skills-text-subtitle"
              }
            >
              {skillsSection.subTitle}
            </p>
            <SoftwareSkill />
            <div>
              {skillsSection.skills.map((skill) => (
                <p
                  key={skill}
                  className={
                    isDark
                      ? "dark-mode subTitle skills-text"
                      : "subTitle skills-text"
                  }
                >
                  {skill}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
