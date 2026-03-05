import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.jpg"; // <- add your logo image in assets folder

const Navbar = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        <img
          src={logo}
          alt="Housenama Logo"
          style={{ height: "50px", cursor: "pointer" }}
        />
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection("home")}>Home</li>
        <li onClick={() => scrollToSection("features")}>Features</li>
        <li onClick={() => scrollToSection("house")}>Collections</li>
        <li onClick={() => scrollToSection("wallpapers")}>Live Preview</li>
        <li onClick={() => scrollToSection("best-sellers")}>Best Sellers</li>
        <li onClick={() => scrollToSection("customer-ratings")}>Reviews</li>
      </ul>

      <div className="icons" onClick={() => navigate("/cart")}>
        🛒 {cart.length > 0 && <span>({cart.length})</span>}
      </div>
    </nav>
  );
};

export default Navbar;