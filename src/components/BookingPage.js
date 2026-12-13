import React, { useState } from "react";
import BookingForm from "./BookingForm";
import BookingSlot from "./BookingSlot";

const STANDARD_SLOTS = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
];

/**
 * Reservations page hosting the BookingForm and live BookingSlot availability board.
 */
function BookingPage({
  availableTimes,
  dispatch,
  submitForm,
  submissionError,
}) {
  const [selectedSlot, setSelectedSlot] = useState(availableTimes[0] || "");

  return (
    <div className="booking-page">
      <section className="page-banner" aria-labelledby="booking-page-title">
        <div className="container">
          <h1 id="booking-page-title" className="page-banner__title">
            Reserve a Table
          </h1>
          <p className="page-banner__subtitle">
            Enjoy authentic Mediterranean cuisine in the heart of Chicago.
            Choose your preferred date, seating, and available time slot below.
          </p>
        </div>
      </section>

      <section className="booking-content container" aria-label="Booking Area">
        <div className="booking-layout">
          <div className="booking-form-wrapper">
            <BookingForm
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              selectedTime={selectedSlot}
              onTimeSelect={setSelectedSlot}
              submissionError={submissionError}
            />
          </div>

          <aside
            className="booking-sidebar"
            aria-labelledby="slots-panel-heading"
          >
            <div className="slots-panel">
              <h2 id="slots-panel-heading" className="slots-panel__title">
                Live Time Slot Availability
              </h2>
              <p className="slots-panel__hint">
                Click an available slot to auto-select it in the reservation
                form.
              </p>
              <div className="slots-grid">
                {STANDARD_SLOTS.map((slot) => {
                  const isAvailable = availableTimes.includes(slot);
                  return (
                    <BookingSlot
                      key={slot}
                      time={slot}
                      isBooked={!isAvailable}
                      isSelected={isAvailable && selectedSlot === slot}
                      onSelect={(chosen) => setSelectedSlot(chosen)}
                    />
                  );
                })}
              </div>
            </div>

            <div className="info-card">
              <h3>Dining Guidelines</h3>
              <ul>
                <li>Reservations are held for up to 15 minutes.</li>
                <li>For parties larger than 10 guests, please call (312) 555-0198.</li>
                <li>Complimentary lemon sorbet for Birthday &amp; Anniversary bookings.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default BookingPage;
