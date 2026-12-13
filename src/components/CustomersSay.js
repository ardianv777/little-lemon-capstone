import React from "react";
import { TESTIMONIALS_DATA } from "../data/restaurantData";

/**
 * Testimonials section showcasing verified guest ratings and quotes.
 */
function CustomersSay() {
  return (
    <section
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <h2
          id="testimonials-heading"
          className="section-title testimonials-title"
        >
          Testimonials
        </h2>
        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div
                className="testimonial-rating"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {"★".repeat(item.rating)}
                {"☆".repeat(5 - item.rating)}
              </div>
              <div className="testimonial-user">
                <div
                  className="testimonial-avatar"
                  style={{ backgroundColor: item.avatarColor }}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div>
                  <h3 className="testimonial-name">{item.name}</h3>
                  <p className="testimonial-handle">{item.handle}</p>
                </div>
              </div>
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomersSay;
