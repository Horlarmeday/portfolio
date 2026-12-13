import { lazy, Suspense } from "react";
import "./DisplayLottie.css";

const LottieSvg = lazy(() =>
  import("lottie-react").then((module) => ({ default: module.LottieSvg })),
);

export default function DisplayLottie({ src, aspectRatio, label }) {
  return (
    <div
      className="lottie-frame"
      style={{ aspectRatio }}
      role="img"
      aria-label={label}
    >
      <Suspense fallback={null}>
        <LottieSvg src={src} className="lottie-player" autoplay loop />
      </Suspense>
    </div>
  );
}
