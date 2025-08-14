import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>Court Case AI System</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/summarize">Summarize</Link></li>
        <li><Link to="/predict">Predict</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
