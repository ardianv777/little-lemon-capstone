import React from "react";

/**
 * About Little Lemon Chicago section sharing the founders' backstory.
 */
function Chicago() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div className="about-content">
          <h2 id="about-heading" className="about-title">
            Little Lemon
          </h2>
          <h3 className="about-subtitle">Chicago</h3>
          <p className="about-text">
            Founded by brothers Mario and Adrian, Little Lemon has been a
            beloved neighborhood bistro in the heart of Chicago since 2012.
            Drawing inspiration from Italian, Greek, and Turkish kitchens, every
            plate pairs time-honored family recipes with vibrant seasonal produce.
          </p>
          <p className="about-text">
            Whether you join us for a lively Friday evening dinner or an
            intimate anniversary celebration, our dining room welcomes you like
            family.
          </p>
        </div>

        <div className="about-visuals" aria-label="Founders and Kitchen">
          <div className="about-card about-card--back">
            <span className="about-badge">Chef Mario</span>
            <p>Brick-oven artisanal breads &amp; rustic Mediterranean tapas</p>
          </div>
          <div className="about-card about-card--front">
            <span className="about-badge">Chef Adrian</span>
            <p>Modern coastal seafood, citrus desserts &amp; curated pairings</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Chicago;
