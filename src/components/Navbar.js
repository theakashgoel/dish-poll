import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <Link to="/voting">Voting</Link>
      <Link to="/results">Results</Link>
    </nav>
  );
};

export default Navbar;