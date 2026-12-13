import { useContext, useState } from "react";
import "./Header.css";
import ToggleSwitch from "../toggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import useHideOnScroll from "../../hooks/useHideOnScroll";
import {
  greeting,
  workExperiences,
  skillsSection,
  bigProjects,
  openSource,
  achievementSection,
} from "../../portfolio";

const navItems = [
  { href: "#skills", label: "Skills", visible: skillsSection.display },
  {
    href: "#experience",
    label: "Work Experiences",
    visible: workExperiences.display,
  },
  { href: "#projects", label: "Projects", visible: bigProjects.display },
  { href: "#opensource", label: "Open Source", visible: openSource.display },
  {
    href: "#achievements",
    label: "Achievements",
    visible: achievementSection.display,
  },
  { href: "#contact", label: "Contact Me", visible: true },
].filter((item) => item.visible);

export default function Header() {
  const { isDark } = useContext(StyleContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const hidden = useHideOnScroll();

  return (
    <div
      className={
        hidden && !menuOpen ? "header-wrapper header-hidden" : "header-wrapper"
      }
    >
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="#greeting" className="logo">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <input
          className="menu-btn"
          type="checkbox"
          aria-label="Menu"
          id="menu-btn"
          checked={menuOpen}
          onChange={(event) => setMenuOpen(event.target.checked)}
        />
        <label className="menu-icon" htmlFor="menu-btn">
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <div className="theme-toggle-item">
              <ToggleSwitch />
            </div>
          </li>
        </ul>
      </header>
    </div>
  );
}
