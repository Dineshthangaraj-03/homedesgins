// LivePreview.js
import React, { useState } from "react";
import live from "../assets/live.jpg";

const LivePreview = () => {
  const [name, setName] = useState("Your Name");

  return (
    <section id="live-preview" className="live-preview">  {/* Live Preview */}
      <div className="preview-image">
        <img src={live} alt="Nameplate Preview" />
      </div>
      <div className="input-box">
        <h2>Surname</h2>
        <input
          type="text"
          placeholder="Enter your surname"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <h2>Name(s)</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="live-text">
        <h2>Live Preview</h2>
        <p>See your customized nameplate before placing an order.</p>
      </div>
    </section>
  );
};

export default LivePreview;