import React from "react";
import "./Header.css";
import img from "../../assets/github.png";

const Header = ({ children }) => {
  return (
    <div className="container">
      <img src={img} alt="logo github" width={250} />
      {children}
    </div>
  );
};

export default Header;
