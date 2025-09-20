import React from "react";
import logo from "../Images/logo.png";

function Header() {
  return (
    <div style={{ display: "flex", width: "100%" }}>
      <div className="logo" style={{ margin: "10px", marginRight: "50%", width: "50%" }}>
        <img src={logo} alt="Logo" />
        <span>Student Resource Hub</span>
      </div>

      <nav
        className="navbar"
        style={{
          width: "50%",
          padding: "5px",
          borderTopLeftRadius: "100px",
          borderBottomLeftRadius: "100px",
          marginRight: "0px",
        }}
      >
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/auth?mode=signup">Sign Up</a></li>
          <li><a href="/auth?mode=login">Login</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </nav>
    </div>
  );
}

export default Header;
