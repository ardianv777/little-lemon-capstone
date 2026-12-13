import React from "react";
import { Link } from "react-router-dom";

/**
 * Confirmation view displayed once a table reservation succeeds via submitAPI.
 */
function ConfirmedBooking({ bookingData }) {
  return (
    <section
      className="confirmed-section container"
      aria-labelledby="confirmed-heading"
    >
      <div className="confirmed-card">
        <div className="confirmed-badge" aria-hidden="true">
          ✓
        </div>
        <h1 id="confirmed-heading" className="confirmed-title">
          Booking Confirmed!
        </h1>
        <p className="confirmed-lead">
          Thank you{bookingData?.fullName ? `, ${bookingData.fullName}` : ""}!
          Your table at Little Lemon Chicago has been successfully reserved.
        </p>

        {bookingData ? (
          <dl className="confirmed-details">
            <div className="confirmed-row">
              <dt>Confirmation ID</dt>
              <dd>{bookingData.confirmationId}</dd>
            </div>
            <div className="confirmed-row">
              <dt>Date</dt>
              <dd>{bookingData.date}</dd>
            </div>
            <div className="confirmed-row">
              <dt>Time</dt>
              <dd>{bookingData.time}</dd>
            </div>
            <div className="confirmed-row">
              <dt>Guests</dt>
              <dd>{bookingData.guests}</dd>
            </div>
            <div className="confirmed-row">
              <dt>Occasion</dt>
              <dd>{bookingData.occasion}</dd>
            </div>
            <div className="confirmed-row">
              <dt>Seating</dt>
              <dd>{bookingData.seating}</dd>
            </div>
            {bookingData.requests && (
              <div className="confirmed-row">
                <dt>Special Requests</dt>
                <dd>{bookingData.requests}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="confirmed-fallback">
            Your reservation details have been recorded. We look forward to
            welcoming you!
          </p>
        )}

        <div className="confirmed-actions">
          <Link to="/" className="btn-primary" aria-label="On Click">
            Back to Home
          </Link>
          <Link
            to="/reservations"
            className="btn-secondary"
            aria-label="On Click"
          >
            Book Another Table
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
