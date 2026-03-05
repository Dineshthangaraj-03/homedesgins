import React from "react";
import pers1 from "../assets/pers1.jpg";
import pers2 from "../assets/pers2.jpg";
import pers3 from "../assets/pers3.jpg";
import pers4 from "../assets/pers4.jpg";
import pers5 from "../assets/pers5.jpg";
import pers6 from "../assets/pers6.jpg";

const images = [pers1, pers6, pers3,pers4,pers5,pers2];

const CustomerImages = () => {
  return (
    <section id="customer-images" className="customer-section">
     <h2>HousesOfHousenama</h2>
      <div className="customer-grid">
        {images.map((img, idx) => (
          <div className="customer-card" key={idx}>
            <img src={img} alt={`customer-${idx}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerImages;