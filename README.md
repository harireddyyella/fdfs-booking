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
