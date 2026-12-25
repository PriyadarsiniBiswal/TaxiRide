import React from "react";
import { Link } from "react-router-dom";
import logo from "../logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <img src={logo} alt="Book a Taxi" />
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/booking" className="book-button">
            Book a Ride
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;