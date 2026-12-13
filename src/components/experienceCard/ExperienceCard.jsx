import { useState } from "react";
import { getColorSync } from "colorthief";
import "./ExperienceCard.css";

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

export default function ExperienceCard({ cardInfo, isDark }) {
  const [logoColor, setLogoColor] = useState(null);
  const textClass = isDark ? " dark-mode-text" : "";

  function extractColor(event) {
    try {
      setLogoColor(getColorSync(event.currentTarget)?.css() ?? null);
    } catch {
      setLogoColor(null);
    }
  }

  const bannerColor = cardInfo.bannerColor ?? logoColor ?? undefined;

  return (
    <div className={isDark ? "experience-card-dark" : "experience-card"}>
      <div
        style={bannerColor ? { background: bannerColor } : undefined}
        className="experience-banner"
      >
        <div className="experience-blurred_div"></div>
        <div className="experience-div-company">
          <h3 className="experience-text-company">{cardInfo.company}</h3>
        </div>
        {cardInfo.companylogo ? (
          <img
            crossOrigin="anonymous"
            className="experience-roundedimg"
            src={cardInfo.companylogo}
            alt={cardInfo.company}
            onLoad={extractColor}
          />
        ) : (
          <div
            className="experience-roundedimg experience-monogram"
            style={{ color: cardInfo.bannerColor }}
            aria-hidden="true"
          >
            {initials(cardInfo.company)}
          </div>
        )}
      </div>
      <div className="experience-text-details">
        <h3 className={`experience-text-role${textClass}`}>{cardInfo.role}</h3>
        <h3 className={`experience-text-date${textClass}`}>{cardInfo.date}</h3>
        {cardInfo.location && (
          <p className={`experience-text-location${textClass}`}>
            {cardInfo.location}
          </p>
        )}
        {cardInfo.desc && (
          <p className={`subTitle experience-text-desc${textClass}`}>
            {cardInfo.desc}
          </p>
        )}
        {cardInfo.descBullets?.length > 0 && (
          <ul className="experience-bullets">
            {cardInfo.descBullets.map((item) => (
              <li key={item} className={`subTitle${textClass}`}>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
