import React, { useRef, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const ratings = [
  {
    id: 1,
    name: "Parul",
    product: "Futura (Gold Stainless Steel) - Contemporary House Number/Name Sign",
    rating: 5,
    comment: "5 Stars - Very good",
  },
  {
    id: 2,
    name: "Venkata",
    product: "Sameeksha - Decorative Wooden Name Plate",
    rating: 5,
    comment: "Excellent quality",
  },
  {
    id: 3,
    name: "Rohit Sharma",
    product: "Excelus Desk",
    rating: 5,
    comment: "Highly satisfied",
  },
  {
    id: 4,
    name: "Priya Nair",
    product: "Golden Portoro",
    rating: 4,
    comment: "Very good",
  },
  {
    id: 5,
    name: "Arjun Mehta",
    product: "Futura Black",
    rating: 5,
    comment: "Amazing quality",
  },
  {
    id: 6,
    name: "Sneha Reddy",
    product: "Modern Steel",
    rating: 4,
    comment: "Very good",
  },
];

const Star = ({ filled }) => <FaStar color={filled ? "#f5b50a" : "#ccc"} />;

const CustomerRatings = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const container = carouselRef.current;
    let scrollAmount = 0;
    const cardWidth = container.scrollWidth / ratings.length;

    const interval = setInterval(() => {
      scrollAmount += cardWidth;
      if (scrollAmount >= container.scrollWidth - container.clientWidth) {
        scrollAmount = 0; // reset scroll
      }
      container.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }, 3000); // every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="customer-ratings" className="rating-section">
      <h2>Real Customers. Real Reviews.</h2>

      <div className="carousel-container" ref={carouselRef}>
        {ratings.map((r) => (
          <div className="rating-card" key={r.id}>
            <h4>{r.name}</h4>
            <p className="product-name">{r.product}</p>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} filled={star <= r.rating} />
              ))}
            </div>
            <p className="comment">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerRatings;