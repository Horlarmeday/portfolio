import "./Button.css";

export default function Button({ text, className, href, newTab }) {
  return (
    <div className={className}>
      <a
        className="main-button"
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {text}
      </a>
    </div>
  );
}
