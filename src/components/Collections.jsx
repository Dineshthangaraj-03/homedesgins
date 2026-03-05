import React from "react";
import house1 from "../assets/house1.jpg";
import house2 from "../assets/house2.jpg";
import house3 from "../assets/house3.jpg";

const Collections = () => {
  return (
    <section className="collections" id="desk">
       <h2>Designer Name-plate Collections</h2>
      <div className="collection-grid">
        <div className="collection-card">
          <img src={house1} alt="Desk" />
          <p>Desk Name Plates →</p>
        </div>
        <div className="collection-card" id="house">
          <img src={house2} alt="House" />
          <p>House Name Plates →</p>
        </div>
        <div className="collection-card" id="wallpapers">
          <img src={house3} alt="Metal" />
          <p>Metal Name Plates →</p>
        </div>
      </div>
    </section>
  );
};

export default Collections;