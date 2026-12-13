import { fetchAPI } from "./bookingApi";

export const BOOKING_ACTIONS = {
  UPDATE_DATE: "UPDATE_DATE",
  RESERVE_SLOT: "RESERVE_SLOT",
};

/**
 * Initializes available reservation times for today's date.
 * Returns an array of time strings for compatibility with standard
 * Capstone unit tests.
 *
 * @returns {string[]} Non-empty array of available reservation times
 */
export function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

/**
 * Reducer function managing available time slots based on selected date
 * or confirmed reservations.
 *
 * @param {string[]} state - Current available time slots
 * @param {Object} action - Dispatched action ({ type, date, time })
 * @returns {string[]} Updated array of available time slots
 */
export function updateTimes(state, action) {
  if (!action) return state;

  switch (action.type) {
    case BOOKING_ACTIONS.UPDATE_DATE: {
      if (!action.date) return state;
      // Parse YYYY-MM-DD as local midnight to avoid UTC day-shift bugs
      const parsedDate =
        action.date instanceof Date
          ? action.date
          : new Date(`${action.date}T00:00:00`);
      if (Number.isNaN(parsedDate.getTime())) {
        return state;
      }
      return fetchAPI(parsedDate);
    }
    case BOOKING_ACTIONS.RESERVE_SLOT: {
      if (!action.time) return state;
      return state.filter((slot) => slot !== action.time);
    }
    default:
      return state;
  }
}
