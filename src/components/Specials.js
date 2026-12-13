import React from "react";
import { Link } from "react-router-dom";
import { SPECIALS_DATA } from "../data/restaurantData";
import { DishIllustration } from "./LittleLemonArtwork";

/**
 * Highlights section rendering Little Lemon's weekly specials in a responsive 3-column grid.
 */
function Specials() {
  return (
    <section className="specials-section" aria-labelledby="specials-heading">
      <div className="container">
        <div className="specials-header">
          <h2 id="specials-heading" className="section-title">
            This weeks specials!
          </h2>
          <Link to="/menu" className="btn-primary" aria-label="On Click">
            Online Menu
          </Link>
        </div>

        <div className="specials-grid">
          {SPECIALS_DATA.map((dish) => (
            <article key={dish.id} className="special-card">
              <div className="special-card__image">
                <DishIllustration type={dish.imageType} alt={dish.title} />
              </div>
              <div className="special-card__body">
                <div className="special-card__top">
                  <h3 className="special-card__title">{dish.title}</h3>
                  <span className="special-card__price">{dish.price}</span>
                </div>
                <p className="special-card__desc">{dish.description}</p>
                <Link
                  to="/order-online"
                  className="special-card__cta"
                  aria-label={`Order ${dish.title} for delivery`}
                >
                  Order a delivery <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
