import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Collections from "./components/Collections";
import LivePreview from "./components/LivePreview";
import BestSellers from "./components/BestSellers";
import CustomerImages from "./components/CustomerImages";
import CustomerRatings from "./components/CustomerRatings";
import SuperiorSection from "./components/SuperiorSection";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
              <Collections />
              <LivePreview />
              <BestSellers />
              <CustomerImages />
              <CustomerRatings />
              <SuperiorSection />
            </>
          }
        />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;