
import React from "react";
import "./Navbar.css"; 
import logo from "../../assets/logo.png";
export default function Navbar() {
  return (
    <div>
      <div className="top-nav">
        <a href="#">Find a Store</a>
        <a href="#">Help</a>
        <a href="#">Join Us</a>
        <a href="#">Sign In</a>
      </div>
      <nav className="main-nav">
        <div className="logo">
          <img src= {logo} alt="Nike" />
        </div>
        <ul className="nav-links">
          <li><a href="#">New & Featured</a></li>
          <li><a href="#">Men</a></li>
          <li><a href="#">Women</a></li>
          <li><a href="#">Kids</a></li>
          <li><a href="#">Sale</a></li>
          <li><a href="#">SNKRS</a></li>
        </ul>
        <div className="nav-icons">
          🔍
          <input type="text" placeholder="Search" className="search-bar" />
          <a className="icon">❤️</a>
          <a className="icon">🛍️</a>
        </div>
      </nav>
      <div className="promo-banner">
        <p>New Styles On Sale: Up to 40% Off <a href="#">Shop All Our New Markdowns</a></p>
      </div>
      
    </div>
  );
}
