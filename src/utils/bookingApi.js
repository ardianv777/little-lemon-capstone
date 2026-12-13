/**
 * Booking API & Form Validation Utilities
 * Mirrors the official Coursera Meta Front-End Capstone booking API
 * (`fetchAPI` & `submitAPI`) with deterministic seeded availability.
 */

const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    s = (s * a) % m;
    return s / m;
  };
};

/**
 * Fetches available reservation time slots for a given Date object.
 * Delegates to window.fetchAPI if loaded externally; otherwise uses
 * the deterministic seeded generator.
 *
 * @param {Date} date - Selected reservation date
 * @returns {string[]} Array of available time strings (e.g. ["17:00", "18:30"])
 */
export function fetchAPI(date) {
  if (typeof window !== "undefined" && typeof window.fetchAPI === "function") {
    return window.fetchAPI(date);
  }

  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return [];
  }

  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i += 1) {
    if (random() < 0.5) {
      result.push(`${i}:00`);
    }
    if (random() < 0.5) {
      result.push(`${i}:30`);
    }
  }

  // Ensure at least one slot is returned if random seed produces empty list
  if (result.length === 0) {
    result.push("18:00", "19:30", "20:30");
  }

  return result;
}

/**
 * Submits reservation form data to the booking API.
 *
 * @param {Object} formData - Reservation payload
 * @returns {boolean} True when submission succeeds
 */
export function submitAPI(formData) {
  if (typeof window !== "undefined" && typeof window.submitAPI === "function") {
    return window.submitAPI(formData);
  }
  return Boolean(
    formData &&
      formData.date &&
      formData.time &&
      Number(formData.guests) >= 1 &&
      Number(formData.guests) <= 10 &&
      formData.occasion
  );
}

/**
 * Returns today's local calendar date formatted as YYYY-MM-DD.
 */
export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Checks whether a YYYY-MM-DD date string is strictly before today.
 */
export function isDateInPast(dateString) {
  if (!dateString) return false;
  return dateString < getTodayDateString();
}

/**
 * Validates reservation form inputs and returns field-level error messages.
 *
 * @param {Object} values
 * @returns {Object} Map of field name -> error message string
 */
export function validateBookingForm(values) {
  const errors = {};

  if (!values.fullName || !values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Name must be at least 2 characters long.";
  }

  if (!values.email || !values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address (e.g., name@example.com).";
  }

  if (!values.date) {
    errors.date = "Please choose a reservation date.";
  } else if (isDateInPast(values.date)) {
    errors.date = "Reservation date cannot be in the past.";
  }

  if (!values.time) {
    errors.time = "Please select an available reservation time.";
  }

  const guestCount = Number(values.guests);
  if (values.guests === "" || values.guests === null || values.guests === undefined) {
    errors.guests = "Please specify the number of guests.";
  } else if (Number.isNaN(guestCount) || !Number.isInteger(guestCount)) {
    errors.guests = "Number of guests must be a whole number.";
  } else if (guestCount < 1 || guestCount > 10) {
    errors.guests = "Number of guests must be between 1 and 10.";
  }

  if (!values.occasion) {
    errors.occasion = "Please choose an occasion.";
  }

  return errors;
}
