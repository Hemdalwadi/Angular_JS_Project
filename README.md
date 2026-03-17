# LuxRide – Car Rental SPA (AngularJS 1.x)

LuxRide is a modern, single–page car rental experience built with **HTML**, **CSS**, and **AngularJS 1.x** using `ngRoute`.  
It showcases a premium glassmorphism UI, car listing with filters and wishlist, and a booking flow with confirmation.

---

## Features

- **Single Page Application**
  - Hash‑based routing (`#/`, `#/cars`, `#/booking`, `#/about`, `#/contact`) using `ngRoute`
- **Car catalogue**
  - Grid of luxury cars with images, type, pricing, specs
  - Filter by category (SUV, Sedan, Sports)
  - Text search by model / type
  - **Favorites / Wishlist** persisted via `localStorage`
- **Booking flow**
  - Booking form with AngularJS validation
  - Optional notes and pickup location
  - Simulated async submission and booking confirmation panel
- **UX & styling**
  - Glassmorphism cards and sticky navbar
  - CSS Grid / Flexbox responsive layout
  - Smooth fade‑in and card animations
  - Google Fonts + Font Awesome icons

---

## Project structure

```text
car-rental-app/
  index.html
  README.md
  css/
    styles.css
    animations.css
  js/
    app.js          # main module + layout controller
    routes.js       # ngRoute configuration
    services.js     # car, booking & favorites services
    directives.js   # custom 'carCard' directive
    controllers.js  # Home, Cars, Booking controllers
  views/
    home.html
    cars.html
    booking.html
    about.html
    contact.html
  assets/
    images/
      ...          # car / hero images (optional when using remote URLs)
  libs/            # optional local AngularJS fallbacks (if you add them)
```

---

## Getting started

1. **Clone or copy** the `car-rental-app` folder onto your machine.
2. (Optional) Add real image files under `assets/images/` and/or update image URLs in `js/services.js`.
3. Open `index.html` in a modern browser (Chrome, Edge, Firefox, etc.).

> The app uses **hash‑based routing**, so it works when opened directly from the filesystem (`file://…`) and does not require a web server.

---

## Tech overview

- **AngularJS 1.x**
  - Module: `carRentalApp` (in `app.js`)
  - Routing with `ngRoute` (configured in `routes.js`)
  - Controllers:
    - `HomeController` – home page CTA logic
    - `CarController` – listing, search, filters, favorites
    - `BookingController` – booking form + confirmation
  - Services:
    - `CarService` – provides car data
    - `BookingService` – simulates async booking
    - `FavoriteService` – manages wishlist in `localStorage`
  - Directive:
    - `carCard` – reusable car card component used in `cars.html`

---

## Customization tips

- **Change cars / pricing**
  - Edit the `cars` array in `js/services.js` (`CarService`) to add, remove, or update vehicles.
- **Update colors / theme**
  - Tweak gradients, borders and glass effects in `css/styles.css`.
- **Animations**
  - Adjust durations or keyframes in `css/animations.css` to speed up / soften transitions.

---

## Notes

- This project is intentionally framework‑light (no build tools) to be easy to open, read, and extend.
- If you serve it via a local web server, you can still use the same `index.html` as the entry point.***

