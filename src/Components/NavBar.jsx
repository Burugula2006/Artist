import React from "react";
import { NavLink } from "react-router-dom";
import "../Pages/Styles/Navbar.css";

function NavBar() {
  return (
    <nav className="custom-navbar">
      <div className="nav-container">

        <div className="nav-logo">
          ArtWork Collab
        </div>

        <ul className="nav-links">
          <li>
            <NavLink to="/" end>Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink to="/artists">Artists</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li>
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default NavBar;