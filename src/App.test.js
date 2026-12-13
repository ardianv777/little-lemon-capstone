import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import BookingForm from "./components/BookingForm";
import {
  BOOKING_ACTIONS,
  initializeTimes,
  updateTimes,
} from "./utils/bookingReducer";
import { validateBookingForm } from "./utils/bookingApi";

describe("Little Lemon Table Reservation App", () => {
  test("renders the BookingForm heading", () => {
    render(<BookingForm availableTimes={["17:00", "18:00"]} />);
    const headingElement = screen.getByText("Book Now");
    expect(headingElement).toBeInTheDocument();
  });

  test("applies HTML5 validation attributes to BookingForm inputs", () => {
    render(<BookingForm availableTimes={["17:00", "18:00"]} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const dateInput = screen.getByLabelText(/choose date/i);
    const timeSelect = screen.getByLabelText(/choose time/i);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    const occasionSelect = screen.getByLabelText(/occasion/i);

    expect(nameInput).toBeRequired();
    expect(nameInput).toHaveAttribute("minLength", "2");
    expect(emailInput).toBeRequired();
    expect(emailInput).toHaveAttribute("type", "email");
    expect(dateInput).toBeRequired();
    expect(dateInput).toHaveAttribute("min");
    expect(timeSelect).toBeRequired();
    expect(guestsInput).toBeRequired();
    expect(guestsInput).toHaveAttribute("min", "1");
    expect(guestsInput).toHaveAttribute("max", "10");
    expect(occasionSelect).toBeRequired();
  });

  test("initializeTimes returns a non-empty array of available booking times", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns updated times when UPDATE_DATE is dispatched", () => {
    const initialState = ["17:00", "18:00"];
    const updatedState = updateTimes(initialState, {
      type: BOOKING_ACTIONS.UPDATE_DATE,
      date: "2026-12-25",
    });

    expect(Array.isArray(updatedState)).toBe(true);
    expect(updatedState.length).toBeGreaterThan(0);
  });

  test("updateTimes removes reserved slot when RESERVE_SLOT is dispatched", () => {
    const initialState = ["17:00", "18:00", "19:00"];
    const updatedState = updateTimes(initialState, {
      type: BOOKING_ACTIONS.RESERVE_SLOT,
      time: "18:00",
    });

    expect(updatedState).toEqual(["17:00", "19:00"]);
  });

  test("validateBookingForm detects invalid fields and accepts valid data", () => {
    const invalidErrors = validateBookingForm({
      fullName: "",
      email: "invalid-email",
      date: "2020-01-01",
      time: "",
      guests: "15",
      occasion: "",
    });

    expect(invalidErrors.fullName).toBe("Please enter your full name.");
    expect(invalidErrors.email).toMatch(/valid email address/i);
    expect(invalidErrors.date).toBe("Reservation date cannot be in the past.");
    expect(invalidErrors.time).toBe("Please select an available reservation time.");
    expect(invalidErrors.guests).toBe("Number of guests must be between 1 and 10.");
    expect(invalidErrors.occasion).toBe("Please choose an occasion.");

    const validErrors = validateBookingForm({
      fullName: "Ardian Vega",
      email: "ardian@example.com",
      date: "2099-12-31",
      time: "19:00",
      guests: "4",
      occasion: "Anniversary",
    });

    expect(Object.keys(validErrors)).toHaveLength(0);
  });

  test("shows validation errors when submitting empty BookingForm and submits valid reservation", () => {
    render(
      <MemoryRouter initialEntries={["/reservations"]}>
        <App />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: /on click/i });
    fireEvent.click(submitButton);

    expect(screen.getByText("Please enter your full name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Ardian Vega" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "ardian@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/number of guests/i), {
      target: { value: "4" },
    });
    fireEvent.change(screen.getByLabelText(/occasion/i), {
      target: { value: "Anniversary" },
    });

    fireEvent.click(submitButton);

    expect(screen.getByText("Booking Confirmed!")).toBeInTheDocument();
    expect(screen.getByText(/Ardian Vega/i)).toBeInTheDocument();
  });
});
