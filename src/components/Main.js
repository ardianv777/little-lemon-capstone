import React, { useReducer, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Homepage from "./Homepage";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";
import {
  AboutPage,
  LoginPage,
  MenuPage,
  OrderOnlinePage,
} from "./InfoPages";
import { submitAPI } from "../utils/bookingApi";
import {
  BOOKING_ACTIONS,
  initializeTimes,
  updateTimes,
} from "../utils/bookingReducer";

/**
 * Semantic <main> component holding application routes and lifted booking state.
 */
function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [submissionError, setSubmissionError] = useState("");
  const navigate = useNavigate();

  const submitForm = (formData) => {
    setSubmissionError("");
    const success = submitAPI(formData);
    if (success) {
      const confirmationId = `LL-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedBooking({ ...formData, confirmationId });
      dispatch({ type: BOOKING_ACTIONS.RESERVE_SLOT, time: formData.time });
      navigate("/confirmed");
      return true;
    }

    setSubmissionError(
      "We could not complete your reservation at this time. Please verify your details and try again."
    );
    return false;
  };

  return (
    <main className="site-main">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route
          path="/reservations"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              submissionError={submissionError}
            />
          }
        />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              submissionError={submissionError}
            />
          }
        />
        <Route
          path="/confirmed"
          element={<ConfirmedBooking bookingData={confirmedBooking} />}
        />
        <Route path="/order-online" element={<OrderOnlinePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </main>
  );
}

export default Main;
