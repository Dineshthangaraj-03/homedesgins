import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPinterest } from "react-icons/fa";

const Footer = () => {
  const handleSubscribe = () => {
    const email = document.getElementById("newsletter-email").value;
    if (!email) {
      alert("Please enter your email!");
      return;
    }
    // Replace this URL with your real newsletter signup page
    window.open(
      `https://www.example.com/newsletter-signup?email=${encodeURIComponent(email)}`,
      "_blank"
    );
  };

  return (
    <footer className="footer">
      {/* Footer Top Columns */}
      <div className="footer-top">
        {/* Policies Column */}
        <div className="footer-col">
          <h4>Policies</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#refund">Return & Refund Policy</a></li>
            <li><a href="#shipping">Shipping Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>

        {/* Blogs Column */}
        <div className="footer-col">
          <h4>Blogs</h4>
          <ul>
            <li><a href="#building-public">Building in Public</a></li>
            <li><a href="#handmade-india">Handmade in India</a></li>
            <li><a href="#buyers-guide">Nameplate Buyer's Guide</a></li>
            <li><a href="#naming-matters">Naming Matters</a></li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#faq">FAQ's</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#houses">#HousesOfHousenama</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#track-order">Track Your Order</a></li>
            <li><a href="#installation">Installation Guide</a></li>
            <li><a href="#franchise">Become a Franchise Partner</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p><strong>Workshop:</strong><br />
            8 & 15, Mulchand Mansion,<br />
            20/30 Princess Street,<br />
            Mumbai - 400002, Maharashtra, India
          </p>

          <p><strong>Regd Office:</strong><br />
            501, Amrita Apartments,<br />
            VS Marg, Dadar W,<br />
            Mumbai - 400028, Maharashtra, India
          </p>

          <p><strong>Phone:</strong> +91 8779295624</p>
          <p className="email"><strong>Email:</strong> help@housenama.com</p>
        </div>
      </div>

      {/* Newsletter / Subscribe */}
      <div className="footer-newsletter">
        <h4>Subscribe to Our Emails</h4>
        <input
          type="email"
          placeholder="Enter your email"
          id="newsletter-email"
        />
        <button onClick={handleSubscribe}>Subscribe</button>
      </div>

      {/* Social Links */}
      <div className="footer-social">
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <FaFacebookF className="social-icon" />
        </a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <FaInstagram className="social-icon" />
        </a>
        <a href="https://twitter.com/" target="_blank" rel="noreferrer">
          <FaTwitter className="social-icon" />
        </a>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
          <FaYoutube className="social-icon" />
        </a>
        <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
          <FaPinterest className="social-icon" />
        </a>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2026 Housenama</p>
      </div>
    </footer>
  );
};

export default Footer;