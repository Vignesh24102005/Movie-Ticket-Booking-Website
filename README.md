# CineBook — Movie Ticket Booking Website

A complete, responsive **React JS** frontend application for browsing movies, exploring cinemas, selecting interactive theater seats, adding snacks, applying promo codes, and generating printable digital e-tickets.

## Technologies Used

- **React JS** (components, hooks, state management)
- **HTML5**
- **CSS3** (custom cinema theme, animations, responsive rules, print stylesheet)
- **Bootstrap 5** (responsive grid, layout utilities, buttons, forms, badges, navbar)
- **JavaScript (ES6+)** (filtering, sorting, seat availability logic, pricing, validation, `localStorage` persistence)

## Features

- **Featured Hero Spotlight Carousel** with quick Book Tickets, Watch Trailer preview modal, and More Info actions
- **City Selector & Live Search** across movie titles, genres, languages, directors, and cast
- **Now Showing & Coming Soon Catalog** with genre pills, language filter, and sorting (Top Rated, Latest Release, Title A–Z)
- **Movie Details Modal** with synopsis, cast & crew, ratings, formats, audience reviews, and release reminders (`Notify Me`)
- **3-Step Booking Wizard**:
  1. **Showtime Selection** — 7-day date strip, cinema list, format & language filters, free cancellation toggle, occupancy color indicators
  2. **Interactive Seat Map** — curved illuminated screen, VIP Recliner / Gold Prime / Silver Classic tiers with dynamic pricing, max seat limit selector (1–10), occupied seats synced with `localStorage`
  3. **Snacks & Checkout** — optional popcorn/nachos/combo cart with +/- counters, promo codes (`FIRST100`, `MOVIE20`, `IMAX150`, `SNACK50`), fee & GST calculation, contact & payment form validation (simulated demo checkout)
- **Digital E-Ticket Confirmation** — unique Booking ID, deterministic SVG QR code, printable ticket layout (`window.print()`), and downloadable `.txt` ticket summary
- **My Bookings Management** — view confirmed/cancelled tickets, open E-Ticket modal, and cancel reservations (automatically freeing those seats)
- **Offers & Partner Cinemas Views** — one-click copy promo codes and filterable cinema directory

## Project Structure

```text
movie-ticket-booking-website/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── images/                # Local high-resolution poster & hero artwork
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── custom.css         # Dark cinema theme + Bootstrap overrides + print CSS
    ├── data/
    │   └── moviesData.js      # Movies, cinemas, seat rows, snacks, and offers
    ├── utils/
    │   └── bookingUtils.js    # Dates, seat hashing, discounts, QR generator, storage
    └── components/
        ├── BookingWizard.jsx
        ├── CinemasView.jsx
        ├── Footer.jsx
        ├── HeroSpotlight.jsx
        ├── Icons.jsx
        ├── MovieCard.jsx
        ├── MovieDetailsModal.jsx
        ├── MyBookingsView.jsx
        ├── Navbar.jsx
        ├── OffersView.jsx
        ├── SeatSelector.jsx
        ├── ShowtimeSelector.jsx
        ├── SnacksCheckout.jsx
        ├── TicketConfirmation.jsx
        ├── ToastStack.jsx
        └── TrailerModal.jsx
```

## Getting Started

Make sure you have **Node.js (v18+)** installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## Demo Promo Codes

| Code | Offer |
| --- | --- |
| `FIRST100` | Flat ₹100 off (min order ₹400) |
| `MOVIE20` | 20% off up to ₹250 (min order ₹500) |
| `IMAX150` | ₹150 off on IMAX or 4DX shows (min order ₹650) |
| `SNACK50` | ₹50 off snacks (min snack subtotal ₹250) |

> **Note:** Checkout and payment are simulated frontend workflows. No real payments are processed, and bookings persist locally in browser `localStorage`.
