import React from "react";
import "../App.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="nav-container">
      <h2>Dashboard</h2>

      <div className="btn-container">
        <Link to="/">
          <button>Home</button>
        </Link>

        <Link to="/about">
          <button>About</button>
        </Link>

        <Link to="/contact">
          <button>Contact</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
