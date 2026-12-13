import "./Progress.css";
import { illustration, techStack } from "../../portfolio";
import Reveal from "../../components/reveal/Reveal";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import build from "../../assets/lottie/build.json?url";
import skill from "../../assets/images/skill.svg";

export default function StackProgress() {
  if (!techStack.viewSkillBars) {
    return null;
  }
  return (
    <Reveal>
      <div className="skills-container">
        <div className="skills-bar">
          <h2 className="skills-heading">Proficiency</h2>
          {techStack.experience.map((exp) => (
            <div key={exp.Stack} className="skill">
              <p>{exp.Stack}</p>
              <div
                className="meter"
                role="meter"
                aria-label={exp.Stack}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={parseInt(exp.progressPercentage, 10)}
              >
                <span style={{ width: exp.progressPercentage }}></span>
              </div>
            </div>
          ))}
        </div>
        <div className="skills-image">
          {illustration.animated ? (
            <DisplayLottie
              src={build}
              aspectRatio="16 / 9"
              label="Building software"
            />
          ) : (
            <img alt="Skills" src={skill} />
          )}
        </div>
      </div>
    </Reveal>
  );
}
