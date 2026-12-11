# Fade Studio

Concept project: fictional barber shop with online booking, built for a portfolio.

- Pure HTML, CSS and JavaScript. No server needed.
- Booking flow: service, date, time slot, contact details, confirmation.
- Closed days (Sunday, Monday) and past hours are blocked. Some slots are shown as taken for the demo.
- Confirmation screen with a reference code, a calendar file (.ics) and a WhatsApp button.
- Bookings are only stored in the visitor's browser. A real salon would need a backend or a booking service.

## Before publishing

1. Open `script.js` and change `WHATSAPP_NUMBER` (international format, no `+`).
2. Edit `SERVICES`, `OPEN_DAYS`, `OPEN_FROM` and `LAST_START` at the top of `script.js` to match the real salon.

Free hosting: drag this folder to Netlify Drop, or push it to GitHub Pages.
