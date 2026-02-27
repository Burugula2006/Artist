import React from "react";
import { useState } from "react";
import '../Pages/Styles/NavBar.css'
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import profile from '../assets/profile.png' ;
import { useRef , useEffect } from "react";
function NavBar() {

  const[token , setToken] = useState(true)
  const[showMenu , setShowMenu] = useState(false)
  const profileref = useRef(null) ;
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileref.current && !profileref.current.contains(e.target)) {
        setShowMenu(false);
      }
      // if (e.target.classList.contains("dropdown-item") && profileref.current && profileref.current.contains(e.target)) {
      //   setShowMenu(false);
      // }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <>
    <nav className="navbar navbar-expand-md navbar-light bg-light border-bottom"> 

      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand " to="/">
          ArtWork Connect
        </NavLink>

        {/* Toggle Button (for small devices) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <NavLink to="/" className= { ({ isActive }) => isActive ? "nav-link active" : "nav-link" } end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className= { ({ isActive }) => isActive ? "nav-link active" : "nav-link" } to="/about">
                About Us
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className= { ({ isActive }) => isActive ? "nav-link active" : "nav-link" } to="/artists">
                Artists
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className= { ({ isActive }) => isActive ? "nav-link active" : "nav-link" } to="/contact">
                Contact
              </NavLink>
            </li>
            <li className="nav-item ms-3 position-relative">

          {token ? (
            <div
              className="profile-wrapper"
              ref={profileref}
            >
              <img
                src={profile}
                alt="Profile"
                className="profile-pic"
                onClick={() => setShowMenu(prev => !prev)}  
              />

              {showMenu && (
                <div className="dropdown-box">
                  <p className = "dropdown-item " onClick={() => {
                    setShowMenu(false);
                    navigate("/profile")}}>
                    My Profile
                  </p>

                  <p  className = "dropdown-item" onClick={() => {
                    setShowMenu(false);
                    navigate("/bookings")}}>
                    My Bookings
                  </p>

                  <p
                    className="dropdown-item text-danger"
                    onClick={() => {
                      setShowMenu(prev => !prev);
                      setToken(false);
                      navigate("/");
                    }}
                  >
                    Logout
                  </p>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="btn btn-outline-dark"
            >
              Login
            </button>
          )}

        </li>
          </ul>
        </div>
        </div>
    </nav>
    </>
  );
}

export default NavBar;