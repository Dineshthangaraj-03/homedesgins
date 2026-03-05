import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === parseInt(id));
  if (!product) return <h2>Product Not Found</h2>;

  const [selectedImage, setSelectedImage] = useState(product.image);

  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart"); // Go to cart after adding
  };

  return (
    <div className="product-details-container">
      <div className="product-images">
        <img className="main-image" src={selectedImage} alt={product.name} />
        <div className="thumbnail-row">
          {/* If product had multiple images */}
          {[product.image].map((img, idx) => (
            <img
              key={idx}
              className={`thumbnail ${img === selectedImage ? "active" : ""}`}
              src={img}
              alt={`thumb-${idx}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      <div className="product-content">
        <h2>{product.name}</h2>
        <p className="price">₹ {product.price}</p>
        <p className="description">
          High-quality handcrafted nameplate. Customize it with your name or house number.
        </p>
        <div className="buttons">
          <button className="btn-add" onClick={handleAddToCart}>Add to Cart</button>
          <button className="btn-buy">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;