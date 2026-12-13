import { useContext } from "react";
import StyleContext from "../../contexts/StyleContext";
import "./ToggleSwitch.css";

export default function ToggleSwitch() {
  const { isDark, changeTheme } = useContext(StyleContext);

  return (
    <label className="switch">
      <input
        type="checkbox"
        checked={isDark}
        onChange={changeTheme}
        aria-label="Toggle dark mode"
      />
      <span className="slider round"></span>
    </label>
  );
}
