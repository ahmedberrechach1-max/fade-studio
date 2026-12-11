# Fade Studio

Concept project: fictional barber shop with online booking, built for a portfolio.

Live: https://ahmedberrechach1-max.github.io/fade-studio/

- Pure HTML, CSS and JavaScript. No build step, served from the repository root.
- Booking flow: service, date, time slot, contact details, confirmation.
- Closed days (Sunday, Monday) and past hours are blocked. Some slots are shown as taken for the demo.
- Confirmation screen with a reference code, a calendar file (.ics) and a WhatsApp button.
- Bookings are only stored in the visitor's browser. A real salon would need a backend or a booking service.

## Credits

Photographs from Pexels (free to use, no attribution required). Each was cropped to 3:2,
resized to 1000x667 and shown in black and white to match the design.

- Interior: "Interior of a barber shop with vintage leather chairs and checkered floor"
  https://www.pexels.com/photo/interior-of-a-barber-shop-with-vintage-leather-chairs-and-checkered-floor-17665771/
- Fade cut: "Man getting a haircut"
  https://www.pexels.com/photo/man-getting-a-haircut-7447133/
- Beard: "Man getting a beard cut"
  https://www.pexels.com/photo/man-getting-a-beard-cut-3998417/
- Tools: "Tools at barbershop"
  https://www.pexels.com/photo/tools-at-barbershop-7697711/

- The salon, its prices and its opening hours are fictional.

## Editing

- `WHATSAPP_NUMBER`, `SERVICES`, `OPEN_DAYS`, `OPEN_FROM` and `LAST_START` sit at the top of `script.js`.
- A real deployment would need a backend or booking service; nothing is stored on a server here.
