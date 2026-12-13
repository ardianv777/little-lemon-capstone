import React from "react";
import { Link } from "react-router-dom";
import { LittleLemonLogo } from "./LittleLemonArtwork";
import Nav from "./Nav";

/**
 * Top semantic <header> containing the Little Lemon brand logo and primary navigation.
 */
function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo-link" aria-label="Little Lemon Home">
          <LittleLemonLogo />
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
