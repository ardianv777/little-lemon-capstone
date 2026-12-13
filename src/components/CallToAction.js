import React from "react";
import { Link } from "react-router-dom";
import { HeroVisual } from "./LittleLemonArtwork";

/**
 * Hero / Call-to-Action section introducing Little Lemon Chicago and linking to table booking.
 */
function CallToAction() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 id="hero-title" className="hero-title">
            Little Lemon
          </h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-description">
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist. Reserve your table
            online in seconds and join us for dinner tonight.
          </p>
          <Link
            to="/reservations"
            className="btn-primary"
            aria-label="On Click"
          >
            Reserve a Table
          </Link>
        </div>
        <div className="hero-media">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
