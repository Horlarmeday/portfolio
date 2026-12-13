import "./loading.css";

const circles = Array.from({ length: 12 }, (_, index) => index + 1);

export default function Loading() {
  return (
    <div className="centerContent">
      <div className="sk-circle">
        {circles.map((n) => (
          <div key={n} className={`sk-circle${n} sk-child`}></div>
        ))}
      </div>
    </div>
  );
}
