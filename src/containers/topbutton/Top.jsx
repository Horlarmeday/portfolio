import useScrolledPast from "../../hooks/useScrolledPast";
import "./Top.css";

export default function Top() {
  const visible = useScrolledPast(20);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      id="topButton"
      title="Go to top"
      aria-label="Go to top"
      style={{ visibility: visible ? "visible" : "hidden" }}
    >
      <i className="fas fa-hand-point-up" aria-hidden="true"></i>
    </button>
  );
}
