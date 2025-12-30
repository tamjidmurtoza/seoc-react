import { Link } from "react-router-dom";

const ButtonStyle4Type2 = ({ btnText, btnUrl }) => {
  if (!btnText) return null; // no text → nothing shown
  if (btnUrl) {
    return (
      <Link to={btnUrl} className="header-btn4 btn2">
        {btnText}
      </Link>
    );
  }
  return (
    <button to={btnUrl} className="header-btn4 btn2">
      {btnText}
    </button>
  );
};

export default ButtonStyle4Type2;
