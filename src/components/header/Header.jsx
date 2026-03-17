import React from "react";
import "./Header.css";
import { FiSearch, FiHeart, FiShoppingCart, FiChevronDown } from "react-icons/fi";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <div className="top-bar">
        <p>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50!
          <span className="shop-now"> ShopNow</span>
        </p>

        <div className="language">
          English <FiChevronDown size={14} />
        </div>
      </div>

      <div className="navbar">
        <Link to="/" className="logo">
          Exclusive
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about">About</Link>
          <Link to="/sign in">Sign Up</Link>
        </nav>

        <div className="nav-right">
          <div className="search-box">
            <input placeholder="What are you looking for?" />
            <FiSearch />
          </div>

          <FiHeart className="icon" />
          <Link to="/cart">
            <FiShoppingCart className="icon" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;