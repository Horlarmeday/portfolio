import "./SoftwareSkill.css";
import { skillsSection } from "../../portfolio";

export default function SoftwareSkill() {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons">
        {skillsSection.softwareSkills.map((skill) => (
          <li key={skill.skillName} className="software-skill-inline">
            <span
              className="software-skill-icon"
              aria-hidden="true"
              style={{
                WebkitMaskImage: `url("${skill.icon}")`,
                maskImage: `url("${skill.icon}")`,
              }}
            ></span>
            <p>{skill.skillName}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
