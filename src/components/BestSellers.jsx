import React from "react";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import products from "../data/products";

const BestSellers = () => {
  return (
    <section id="best-sellers" className="best-sellers">
      <h2>Meet our Best Sellers</h2>
      <div className="product-grid">
        {products.map((item) => (
          <article className="product-card" key={item.id}>
            <Link to={`/product/${item.id}`}>
              <div className="image-wrapper">
                <img src={item.image} alt={item.name} />
                <span className="eye-icon"><FaEye /></span>
                {item.popular && <span className="badge">Popular</span>}
              </div>
            </Link>
            <h4>{item.name}</h4>
            <p>From ₹ {item.price}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;