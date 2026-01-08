import React from "react";
import "./Navbar.jsx";

function Navbar({ logoText, menu1, menu2, menu3 }) {
  return (
    <nav className="navbar">
      <h2>{logoText}</h2>
      <ul>
        <li>{menu1}</li>
        <li>{menu2}</li>
        <li>{menu3}</li>
      </ul>
    </nav>
  );
}

export default Navbar;
