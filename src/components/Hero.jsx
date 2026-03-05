import React from "react";
import heroImage from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <div className="hero-content" style={{ textAlign: "center" }}>
        <h1>Give your home that finishing touch</h1>

        <button
          className="btn-primary"
          onClick={() => {
            const element = document.getElementById("best-sellers");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Meet our Best Sellers →
        </button>
      </div>
    </section>
  );
};

export default Hero;