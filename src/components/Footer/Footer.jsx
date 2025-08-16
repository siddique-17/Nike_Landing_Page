import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Resources</h3>
          <ul>
            <li><a href="/store">Find A Store</a></li>
            <li><a href="/member">Become A Member</a></li>
            <li><a href="/feedback">Send Us Feedback</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Help</h3>
          <ul>
            <li><a href="/help">Get Help</a></li>
            <li><a href="/order-status">Order Status</a></li>
            <li><a href="/delivery">Delivery</a></li>
            <li><a href="/returns">Returns</a></li>
            <li><a href="/payment">Payment Options</a></li>
            <li><a href="/contact">Contact Us On Nike.com Inquiries</a></li>
            <li><a href="/contact-other">Contact Us On All Other Inquiries</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="/about">About Nike</a></li>
            <li><a href="/news">News</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/investors">Investors</a></li>
            <li><a href="/sustainability">Sustainability</a></li>
            <li><a href="/report">Report a Concern</a></li>
          </ul>
        </div>

        <div className="location-selector">
          <a href="/location" className="location-link">
            <span className="globe-icon">🌐</span>
            India
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="copyright">
          © 2025 Nike, Inc. All rights reserved
        </div>
        <div className="footer-links">
          <button className="guides-button">Guides</button>
          <a href="/terms-of-sale">Terms of Sale</a>
          <a href="/terms-of-use">Terms of Use</a>
          <a href="/privacy">Nike Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;