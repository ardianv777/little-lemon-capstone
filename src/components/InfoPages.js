import React, { useState } from "react";
import { Link } from "react-router-dom";
import Chicago from "./Chicago";
import Specials from "./Specials";

export function AboutPage() {
  return (
    <div className="subpage">
      <section className="page-banner" aria-labelledby="about-page-title">
        <div className="container">
          <h1 id="about-page-title" className="page-banner__title">
            About Little Lemon
          </h1>
          <p className="page-banner__subtitle">
            Family traditions, Mediterranean warmth, and modern Chicago hospitality.
          </p>
        </div>
      </section>
      <Chicago />
    </div>
  );
}

export function MenuPage() {
  return (
    <div className="subpage">
      <section className="page-banner" aria-labelledby="menu-page-title">
        <div className="container">
          <h1 id="menu-page-title" className="page-banner__title">
            Our Mediterranean Menu
          </h1>
          <p className="page-banner__subtitle">
            Prepared fresh every day using seasonal Illinois produce and imported olive oils.
          </p>
        </div>
      </section>
      <Specials />
    </div>
  );
}

export function OrderOnlinePage() {
  return (
    <section className="container subpage-card-wrap" aria-labelledby="order-title">
      <div className="subpage-card">
        <h1 id="order-title">Order Online</h1>
        <p>
          Online delivery ordering is coming soon! In the meantime, reserve a
          table to enjoy our freshly prepared dishes in our Chicago dining room.
        </p>
        <Link to="/reservations" className="btn-primary" aria-label="On Click">
          Reserve a Table
        </Link>
      </div>
    </section>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusMsg("Please enter both your email and password.");
      return;
    }
    setStatusMsg(`Welcome back! Signed in as ${email}.`);
  };

  return (
    <section className="container subpage-card-wrap" aria-labelledby="login-title">
      <div className="subpage-card">
        <h1 id="login-title">Member Login</h1>
        <form onSubmit={handleLogin} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          {statusMsg && (
            <p className="form-status-note" role="status">
              {statusMsg}
            </p>
          )}
          <button type="submit" className="btn-primary" aria-label="On Click">
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
}
