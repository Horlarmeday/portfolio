import { useContext } from "react";
import "./WorkExperience.css";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import Reveal from "../../components/reveal/Reveal";
import { workExperiences } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function WorkExperience() {
  const { isDark } = useContext(StyleContext);
  if (!workExperiences.display) {
    return null;
  }
  return (
    <div id="experience">
      <Reveal>
        <div className="experience-container" id="workExperience">
          <div>
            <h2 className="experience-heading">Experiences</h2>
            <div className="experience-cards-div">
              {workExperiences.experience.map((card) => (
                <ExperienceCard
                  key={`${card.company}-${card.date}`}
                  isDark={isDark}
                  cardInfo={card}
                />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
