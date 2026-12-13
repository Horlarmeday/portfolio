import { useEffect, useRef, useState } from "react";
import "./Reveal.css";

const transforms = {
  bottom: (distance) => `translate3d(0, ${distance}, 0)`,
  left: (distance) => `translate3d(-${distance}, 0, 0)`,
  right: (distance) => `translate3d(${distance}, 0, 0)`,
};

const prefersReducedMotion = () =>
  typeof window === "undefined" ||
  !("IntersectionObserver" in window) ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Reveal({
  children,
  from = "bottom",
  duration = 1000,
  distance = "20px",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    const node = ref.current;
    if (visible || !node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={visible ? "reveal reveal-visible" : "reveal"}
      style={{
        transitionDuration: `${duration}ms`,
        transform: visible ? "none" : transforms[from](distance),
      }}
    >
      {children}
    </div>
  );
}
