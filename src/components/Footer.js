import React from "react";
import { Link } from "react-router-dom";
import { LittleLemonLogo } from "./LittleLemonArtwork";

/**
 * Semantic <footer> featuring doormat navigation, contact details, and social channels.
 */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <LittleLemonLogo light />
          <p className="footer-tagline">
            Authentic Mediterranean dining in Chicago.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Doormat Navigation</h3>
          <ul className="footer-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/menu">Menu</Link>
            </li>
            <li>
              <Link to="/reservations">Reservations</Link>
            </li>
            <li>
              <Link to="/order-online">Order Online</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact</h3>
          <address className="footer-address">
            <p>142 W Monroe St, Chicago, IL 60603</p>
            <p>
              <a href="tel:+13125550198">(312) 555-0198</a>
            </p>
            <p>
              <a href="mailto:reservations@littlelemon.com">
                reservations@littlelemon.com
              </a>
            </p>
          </address>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Social Media Links</h3>
          <ul className="footer-list">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                X (Twitter)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
