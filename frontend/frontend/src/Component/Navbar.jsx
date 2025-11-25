import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Library</h2>

      <div className="nav-links">
        <Link className="link" to="/">Home</Link>
        <Link className="link" to="/books">Add Book</Link>

        

      </div>
    </nav>
  );
};

export default Navbar;
