import "./Education.css";
import EducationCard from "../../components/educationCard/EducationCard";
import { educationInfo } from "../../portfolio";

export default function Education() {
  if (!educationInfo.display) {
    return null;
  }
  return (
    <div className="education-section" id="education">
      <h2 className="education-heading">Education</h2>
      <div className="education-card-container">
        {educationInfo.schools.map((school) => (
          <EducationCard key={school.schoolName} school={school} />
        ))}
      </div>
    </div>
  );
}
