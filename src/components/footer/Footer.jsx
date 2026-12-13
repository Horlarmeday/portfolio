import { useContext } from "react";
import "./Footer.css";
import Reveal from "../reveal/Reveal";
import StyleContext from "../../contexts/StyleContext";
import { greeting } from "../../portfolio";

export default function Footer() {
  const { isDark } = useContext(StyleContext);
  return (
    <Reveal distance="5px">
      <footer className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          © {new Date().getFullYear()} {greeting.username}
        </p>
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          Theme by{" "}
          <a
            href="https://github.com/saadpasta/developerFolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            developerFolio
          </a>
        </p>
      </footer>
    </Reveal>
  );
}
