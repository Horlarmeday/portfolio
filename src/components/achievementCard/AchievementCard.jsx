import "./AchievementCard.css";

export default function AchievementCard({ card, isDark }) {
  return (
    <div className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      {card.image && (
        <div className="certificate-image-div">
          <img src={card.image} alt={card.title} className="card-image" />
        </div>
      )}
      <div className="certificate-detail-div">
        <h3 className={isDark ? "dark-mode card-title" : "card-title"}>
          {card.title}
        </h3>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>
          {card.subtitle}
        </p>
      </div>
      {card.footerLink?.length > 0 && (
        <div className="certificate-card-footer">
          {card.footerLink.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isDark ? "dark-mode certificate-tag" : "certificate-tag"
              }
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
