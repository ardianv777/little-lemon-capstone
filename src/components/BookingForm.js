import React, { useEffect, useState } from "react";
import {
  getTodayDateString,
  validateBookingForm,
} from "../utils/bookingApi";
import { BOOKING_ACTIONS } from "../utils/bookingReducer";

const INITIAL_TOUCHED = {
  fullName: false,
  email: false,
  date: false,
  time: false,
  guests: false,
  occasion: false,
};

/**
 * Controlled & accessible reservation form with HTML5 constraints,
 * client-side validation, edge-case protection, and API submission.
 */
function BookingForm({
  availableTimes = [],
  dispatch,
  submitForm,
  selectedTime: externalSelectedTime,
  onTimeSelect,
  submissionError,
}) {
  const todayStr = getTodayDateString();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState(availableTimes[0] || "");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("Birthday");
  const [seating, setSeating] = useState("Indoor");
  const [requests, setRequests] = useState("");
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Sync selected time when availableTimes or external slot pill selection changes
  useEffect(() => {
    if (externalSelectedTime && availableTimes.includes(externalSelectedTime)) {
      setTime(externalSelectedTime);
    } else if (!availableTimes.includes(time)) {
      setTime(availableTimes[0] || "");
    }
  }, [availableTimes, externalSelectedTime, time]);

  const currentValues = {
    fullName,
    email,
    date,
    time,
    guests,
    occasion,
    seating,
    requests,
  };

  const errors = validateBookingForm(currentValues);
  const noSlotsAvailable = availableTimes.length === 0;
  const isValid = Object.keys(errors).length === 0 && !noSlotsAvailable;

  const showError = (field) => (touched[field] || submitAttempted) && errors[field];

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    setTouched((prev) => ({ ...prev, date: true }));
    if (dispatch && newDate) {
      dispatch({ type: BOOKING_ACTIONS.UPDATE_DATE, date: newDate });
    }
  };

  const handleTimeChange = (e) => {
    const newTime = e.target.value;
    setTime(newTime);
    setTouched((prev) => ({ ...prev, time: true }));
    if (onTimeSelect) {
      onTimeSelect(newTime);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!isValid) {
      return;
    }

    if (submitForm) {
      submitForm({
        ...currentValues,
        guests: Number(guests),
      });
    }
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-heading"
    >
      <h2 id="booking-form-heading" className="booking-form__heading">
        Book Now
      </h2>
      <p className="booking-form__lead">
        Complete the details below to reserve your table at Little Lemon
        Chicago. Fields marked with <span aria-hidden="true">*</span> are
        required.
      </p>

      {submissionError && (
        <div className="form-banner form-banner--error" role="alert">
          {submissionError}
        </div>
      )}

      {noSlotsAvailable && (
        <div className="form-banner form-banner--error" role="alert">
          All table slots for the selected date are fully booked. Please choose
          another date.
        </div>
      )}

      <div className="form-group">
        <label htmlFor="full-name">Full Name *</label>
        <input
          id="full-name"
          name="fullName"
          type="text"
          placeholder="e.g., Ardian Vega"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          onBlur={handleBlur("fullName")}
          required
          minLength={2}
          aria-required="true"
          aria-invalid={Boolean(showError("fullName"))}
          aria-describedby={showError("fullName") ? "full-name-error" : undefined}
        />
        {showError("fullName") && (
          <span id="full-name-error" className="error-text" role="alert">
            {errors.fullName}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address *</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="e.g., ardian@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={handleBlur("email")}
          required
          aria-required="true"
          aria-invalid={Boolean(showError("email"))}
          aria-describedby={showError("email") ? "email-error" : undefined}
        />
        {showError("email") && (
          <span id="email-error" className="error-text" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="res-date">Choose date *</label>
          <input
            type="date"
            id="res-date"
            name="date"
            value={date}
            min={todayStr}
            onChange={handleDateChange}
            onBlur={handleBlur("date")}
            required
            aria-required="true"
            aria-invalid={Boolean(showError("date"))}
            aria-describedby={showError("date") ? "res-date-error" : undefined}
          />
          {showError("date") && (
            <span id="res-date-error" className="error-text" role="alert">
              {errors.date}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="res-time">Choose time *</label>
          <select
            id="res-time"
            name="time"
            value={time}
            onChange={handleTimeChange}
            onBlur={handleBlur("time")}
            required
            disabled={noSlotsAvailable}
            aria-required="true"
            aria-invalid={Boolean(showError("time"))}
            aria-describedby={showError("time") ? "res-time-error" : undefined}
          >
            {availableTimes.length === 0 ? (
              <option value="">No available times</option>
            ) : (
              availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))
            )}
          </select>
          {showError("time") && (
            <span id="res-time-error" className="error-text" role="alert">
              {errors.time}
            </span>
          )}
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="guests">Number of guests *</label>
          <input
            type="number"
            id="guests"
            name="guests"
            placeholder="2"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            onBlur={handleBlur("guests")}
            required
            aria-required="true"
            aria-invalid={Boolean(showError("guests"))}
            aria-describedby={showError("guests") ? "guests-error" : undefined}
          />
          {showError("guests") && (
            <span id="guests-error" className="error-text" role="alert">
              {errors.guests}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion *</label>
          <select
            id="occasion"
            name="occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            onBlur={handleBlur("occasion")}
            required
            aria-required="true"
            aria-invalid={Boolean(showError("occasion"))}
            aria-describedby={
              showError("occasion") ? "occasion-error" : undefined
            }
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Engagement">Engagement</option>
            <option value="Casual Dining">Casual Dining</option>
          </select>
          {showError("occasion") && (
            <span id="occasion-error" className="error-text" role="alert">
              {errors.occasion}
            </span>
          )}
        </div>
      </div>

      <fieldset className="form-fieldset">
        <legend>Seating Preference</legend>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              name="seating"
              value="Indoor"
              checked={seating === "Indoor"}
              onChange={(e) => setSeating(e.target.value)}
            />
            <span>Indoor Dining Room</span>
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="seating"
              value="Outdoor"
              checked={seating === "Outdoor"}
              onChange={(e) => setSeating(e.target.value)}
            />
            <span>Outdoor Patio</span>
          </label>
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="special-requests">Special Requests (Optional)</label>
        <textarea
          id="special-requests"
          name="requests"
          rows={3}
          placeholder="Dietary allergies, high chair, or celebration notes..."
          value={requests}
          onChange={(e) => setRequests(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className={`btn-primary btn-submit ${
          !isValid ? "btn-submit--incomplete" : ""
        }`}
        aria-label="On Click"
        disabled={noSlotsAvailable}
      >
        Make Your reservation
      </button>
    </form>
  );
}

export default BookingForm;
