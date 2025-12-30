import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

const ButtonStyle4 = ({ btnText, btnUrl }) => {
  if (!btnText) return null; // no text → nothing shown
  if (btnUrl) {
    return (
      <Link to={btnUrl} className="header-btn4">
        {btnText}
      </Link>
    );
  }
  return (
    <button type="submit" className="header-btn4">
      {btnText}
    </button>
  );
};

export default ButtonStyle4;
