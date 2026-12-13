# Little Lemon Restaurant — Table Reservation Web App

**Meta Front-End Developer Professional Certificate — Capstone Project**

A responsive, accessible React web application for **Little Lemon** (Chicago) featuring the restaurant showcase landing page and a complete interactive table booking system backed by client-side validation, reducer state management, unit tests, and booking API integration.

---

## Key Features

- **Semantic HTML5 & Accessibility (WCAG):** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` landmarks, explicit `<label htmlFor>` bindings, `aria-label`, `aria-invalid`, `aria-describedby`, and `role="alert"` live validation messages.
- **Responsive Design (CSS Grid & Flexbox):** Mobile-first breakpoints supporting desktop, tablet, and smartphone viewports including a collapsible mobile navigation menu.
- **Brand Identity & Open Graph Tags:** Styled with Little Lemon's official palette (`#495E57`, `#F4CE14`, `#EE9972`, `#FBDABB`, `#EDEFEE`, `#333333`), Google Fonts (`Markazi Text` & `Karla`), and OGP social meta tags in `public/index.html`.
- **Table Reservation Flow (`/reservations`):**
  - Controlled `BookingForm` with HTML5 & JavaScript validation (full name, email format, non-past date, available time slot, guest count `1–10`, occasion, seating preference, special requests).
  - Live `BookingSlot` panel synced with `useReducer` (`initializeTimes`, `updateTimes`) and `fetchAPI(date)` / `submitAPI(formData)`.
  - Edge-case protection for past dates, invalid guest ranges, full-booked dates, and API submission failures.
  - Confirmation view (`/confirmed`) displaying the reservation summary and confirmation ID.
- **Unit & Integration Testing:** Verified with Jest and React Testing Library (`src/App.test.js`).

---

## Project Structure

```text
little-lemon/
├── public/
│   ├── index.html          # Semantic shell, OGP meta tags, Google Fonts
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── BookingForm.js      # Controlled reservation form & validation
│   │   ├── BookingPage.js      # Reservation layout + live slot availability
│   │   ├── BookingSlot.js      # Individual time-slot button component
│   │   ├── CallToAction.js     # Hero banner with CTA to /reservations
│   │   ├── Chicago.js          # About Little Lemon Chicago story
│   │   ├── ConfirmedBooking.js # Reservation confirmation screen
│   │   ├── CustomersSay.js     # Testimonials grid
│   │   ├── Footer.js           # Doormat nav, address, social links
│   │   ├── Header.js           # Top bar with Little Lemon SVG logo
│   │   ├── Homepage.js         # Main landing composition
│   │   ├── InfoPages.js        # About, Menu, Order Online, Login views
│   │   ├── LittleLemonArtwork.js # Crisp SVG logo & dish illustrations
│   │   ├── Main.js             # Router & lifted booking reducer state
│   │   ├── Nav.js              # Accessible responsive navigation
│   │   └── Specials.js         # Weekly specials 3-column grid
│   ├── data/
│   │   └── restaurantData.js   # Specials & testimonials datasets
│   ├── utils/
│   │   ├── bookingApi.js       # fetchAPI, submitAPI, validateBookingForm
│   │   └── bookingReducer.js   # initializeTimes & updateTimes reducer
│   ├── App.css
│   ├── App.js
│   ├── App.test.js             # Jest + RTL unit & integration tests
│   ├── index.css
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

---

## Setup & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm start
   ```
   Opens at `http://localhost:3000`.
3. **Run unit & integration tests:**
   ```bash
   npm test
   ```
4. **Create production build:**
   ```bash
   npm run build
   ```
