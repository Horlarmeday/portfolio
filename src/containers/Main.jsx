import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/SkillProgress";
import WorkExperience from "./workExperience/WorkExperience";
import Projects from "./projects/Projects";
import StartupProjects from "./startupProjects/StartupProjects";
import Achievement from "./achievement/Achievement";
import Footer from "../components/footer/Footer";
import Education from "./education/Education";
import Top from "./topbutton/Top";
import Profile from "./profile/Profile";
import { StyleProvider } from "../contexts/StyleContext";
import "./Main.css";

const THEME_KEY = "portfolio-theme";

function readStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function storeTheme(value) {
  try {
    window.localStorage.setItem(THEME_KEY, value);
    return true;
  } catch {
    return false;
  }
}

function readInitialTheme() {
  const stored = readStoredTheme();
  if (stored === "dark" || stored === "light") return stored === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Main() {
  const [isDark, setIsDark] = useState(readInitialTheme);

  useEffect(() => {
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    document.body.classList.toggle("dark-mode-body", isDark);
  }, [isDark]);

  const changeTheme = useCallback(() => {
    const next = !isDark;
    storeTheme(next ? "dark" : "light");
    setIsDark(next);
  }, [isDark]);

  const theme = useMemo(() => ({ isDark, changeTheme }), [isDark, changeTheme]);

  return (
    <div className={isDark ? "dark-mode" : undefined}>
      <StyleProvider value={theme}>
        <Header />
        <main>
          <Greeting />
          <Skills />
          <StackProgress />
          <Education />
          <WorkExperience />
          <StartupProjects />
          <Projects />
          <Achievement />
          <Profile />
        </main>
        <Footer />
        <Top />
      </StyleProvider>
    </div>
  );
}
