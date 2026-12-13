import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isLottieExpressionEval = (warning) =>
  warning.code === "EVAL" && warning.id?.includes("/lottie-web/build/player/");

export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
  build: {
    target: "es2022",
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        if (isLottieExpressionEval(warning)) return;
        defaultHandler(warning);
      },
    },
  },
});
