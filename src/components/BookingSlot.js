import React from "react";

/**
 * Displays a single time slot pill indicating availability and allowing quick selection.
 */
function BookingSlot({ time, isSelected, isBooked, onSelect }) {
  return (
    <button
      type="button"
      className={`slot-pill ${
        isBooked
          ? "slot-pill--booked"
          : isSelected
          ? "slot-pill--selected"
          : "slot-pill--available"
      }`}
      disabled={isBooked}
      onClick={() => onSelect(time)}
      aria-label={`Select ${time} reservation slot${
        isBooked ? " (Already booked)" : ""
      }`}
      aria-pressed={isSelected}
    >
      <span className="slot-pill__time">{time}</span>
      <span className="slot-pill__status">
        {isBooked ? "Booked" : isSelected ? "Selected" : "Available"}
      </span>
    </button>
  );
}

export default BookingSlot;
