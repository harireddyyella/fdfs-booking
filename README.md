# FDFS — First Day First Show

A cinema booking interface for Andhra Pradesh and Telangana, designed around zero platform convenience fees.

## Status: sandbox only

All films, venues, showtimes, prices and seat availability are fictional. The browser-only test workflow does not charge money, reserve actual seats, publish partner registrations or issue valid admission tickets. Bookings are saved in the current browser only. No real theatre is represented as partnered.

[Live sandbox](https://harireddyyella.github.io/fdfs-booking/)

## Features

- AP and Telangana city selector, language filters and fictional movie cards
- Date, showtime, seat map, tiered illustrative pricing and zero platform fee
- Test booking receipt and local booking history
- Responsive website, theatre onboarding information, Docker and GitHub Actions
- Health endpoint on the optional Node server

## Run

Node.js 22+, no npm dependencies.

```sh
npm test
npm run check
npm start
```

Open http://localhost:3000.

```sh
docker build -t fdfs .
docker run --rm -p 3000:3000 fdfs
```

## Production requirements

Before enabling real reservations: obtain authorised inventory access and theatre agreements, implement secure customer authentication and server-side inventory with transactional seat locks and expiry, verify payment gateway webhooks on the server, use idempotent booking confirmation, settlement, refunds, verified ticket redemption and audit logs. Add authoritative taxes, ticket pricing and compliance review for each venue. This sandbox neither estimates statutory tax nor processes payments. Real availability and platform economics require external agreements; no live integration is implemented.

## Theatre directory

Search and filter cinema listings by state, city/town or neighbourhood. Real venues are directory entries only, not participating theatres or confirmed current cinemas. No showtimes or test bookings are attributed to a real theatre. The Pages build imports named cinema features from the public OpenStreetMap Overpass API where available; if unavailable, a small reference set is shown. Some city names are approximate nearest mapped towns, labelled "Near". Coverage is incomplete, and closure, renamed venues and duplicates are possible. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under ODbL. The derived map-data JSON is published separately at `theatres-osm.json`. Reference listings use the linked AP cinema register, public reporting, and business lookup results. Run `node scripts/import-theatres.mjs` to refresh locally with internet access.

## Movies and reviews

The home page shows a manually selected snapshot of four real December 2026 releases, with externally linked promotional poster images and brief, attributed paraphrases of critic reviews. The numerical scores are the cited critics' ratings out of five, not FDFS audience averages. Review and rating controls store a personal entry on the current browser only. There is no shared review database or live screening API. Third-party promotional poster rights remain with their owners; secure appropriate media permissions or a licensed feed before commercial use. Fictional booking remains accessible only from the separate test booking area.
