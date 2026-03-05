import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, totalPrice } = useCart();

  if (cart.length === 0) return <h2 style={{ padding: "2rem" }}>Your Cart is Empty</h2>;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.map((item, idx) => (
        <div key={idx} className="cart-item">
          <img className="cart-item-image" src={item.image} alt={item.name} />
          <div className="cart-item-details">
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
          </div>
        </div>
      ))}
      <h3>Total: ₹ {totalPrice}</h3>
    </div>
  );
};

export default Cart;