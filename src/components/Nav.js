import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/order-online", label: "Order Online" },
  { to: "/login", label: "Login" },
];

/**
 * Semantic <nav> component with responsive mobile toggle and accessible ARIA labels.
 */
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="main-nav" aria-label="Primary Navigation">
      <button
        type="button"
        className="nav-toggle"
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation-list"
        aria-label="Toggle navigation menu"
      >
        <span className="hamburger-line" />
        <span className="hamburger-line" />
        <span className="hamburger-line" />
      </button>

      <ul
        id="primary-navigation-list"
        className={`nav-list ${menuOpen ? "nav-list--open" : ""}`}
      >
        {NAV_LINKS.map((item) => (
          <li key={item.to} className="nav-item">
            <NavLink
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
