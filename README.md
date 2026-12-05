# SHYN Signature Salon

Single-page website for **SHYN Signature Salon**, a men's and women's salon in Periyar Nagar, Erode.

## Business Details

- **Name:** SHYN Signature Salon
- **Address:** EVN Road, Periyar Nagar, Erode - 638009
- **Phone / WhatsApp:** 6382748121
- **Hours:** 9 AM – 9 PM, Monday to Sunday
- **Instagram:** [@shynsignaturesalon](https://www.instagram.com/shynsignaturesalon/)

## Project Structure

```text
.
├── index.html          # Main single-page markup, SEO metadata, and HairSalon JSON-LD
├── style.css           # Editorial light/dark theme styles and responsive rules
├── script.js           # Mobile menu, Men/Women menu tabs, gallery lightbox, live hours badge
└── assets/
    ├── logo.jpg        # Salon logo displayed in the Hero section
    ├── menu/           # Original Men's and Women's PDF menu cards
    ├── posters/        # Extracted JPG poster frames for gallery videos
    └── video/          # Gallery video clips (.MOV)
```

## Features

- **Hero:** Full-width layout with salon logo, direct `Call Now` (`tel:+916382748121`), and pre-filled `WhatsApp` booking link.
- **Services:** Static overview of Men's haircuts & styling, Women's haircuts & styling, Hair colour, Hair texture, and Skin care.
- **Menu & Pricing:** Interactive `Men` and `Women` tabs displaying categories and pricing extracted from the salon's menu cards.
- **Gallery:** Asymmetric 4-video grid with poster frames, hover preview on desktop, and a click-to-play lightbox (`Esc` or close button).
- **Visit Us:** Address, phone, Monday–Sunday schedule with a live `Open now` / `Closed` status badge, and an embedded Google Map for Shyn Signature Salon.
- **Mobile Experience:** Full-screen navigation drawer and a sticky bottom Call/WhatsApp bar that appears after scrolling past the Hero.

## Local Preview

Run any static HTTP server in the project root:

```bash
python -m http.server 8123
```

Then open `http://localhost:8123` in your browser.
