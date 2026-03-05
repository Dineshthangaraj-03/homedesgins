import React from "react";
import shop1 from "../assets/shop1.jpg";
import shop2 from "../assets/shop2.jpg";
import shop3 from "../assets/shop3.jpg";

const Features = () => {
  return (
    <section className="features" id="features"> {/* ✅ THIS ID */}
      <h2>Welcome to Housenama. Why buy a nameplate from us?</h2>

      <div className="feature-grid">
        <div className="feature-card">
          <img src={shop1} alt="Experience" />
          <h3>13+ years, 150,000+ name-plates</h3>
          <p>From 2011 to 2024, we have fulfilled over 150,000+ orders.</p>
        </div>

        <div className="feature-card">
          <img src={shop2} alt="Designer Collection" />
          <h3>Exclusive designer collection</h3>
          <p>We collaborate with renowned designers to launch premium collections.</p>
        </div>

        <div className="feature-card">
          <img src={shop3} alt="Guarantee" />
          <h3>100% love-it guarantee</h3>
          <p>Either you love it or we’ll make it right – guaranteed.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;