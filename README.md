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

The home page shows a manually selected snapshot of four real December 2026 releases, with externally hosted promotional poster images and brief, attributed paraphrases of critic reviews. The numerical scores are the cited critics' ratings out of five, not FDFS audience averages. Review and rating controls store a personal entry on the current browser only. There is no shared review database or live screening API. Third-party promotional poster rights remain with their owners; secure appropriate media permissions or a licensed feed before commercial use. Fictional booking remains accessible only from the separate test booking area.

## Publish posters and updates

Repository owners can use [Actions → Publish website and movie updates](https://github.com/harireddyyella/fdfs-booking/actions/workflows/pages.yml) → Run workflow. Fill the title, language, genre, date, authorised poster URL, official film information link, and optionally a rating/5 and attributed review. An existing title+language is updated in place. Input is validated and the workflow commits the catalogue before redeploying. Or edit `public/movies-manual.json` directly. Never submit a secret in workflow inputs or publish a poster without appropriate permission.

The workflow also runs daily (approximately 07:05 IST). Public theatre data is refreshed whenever the map source responds. The movie API refresh is **disabled until authorised access is configured**. For TMDB, obtain the appropriate API licence for your use, add an Actions repository secret `TMDB_READ_TOKEN`, add repository variables `TMDB_LOGO_URL` (approved logo URL) and `TMDB_ENABLED=true`. See [TMDB FAQ](https://developer.themoviedb.org/docs/faq). Its API is free for non-commercial use with attribution; commercial use requires the appropriate licence. The automatic feed imports India release metadata, posters, audience averages out of five and synopses; these are not critic reviews or live seat availability. If a configured API refresh fails, the deployment aborts rather than replacing the last published data with an empty feed. Manual critic reviews remain separate.

Movie details and the booking interface remain within FDFS; no third-party booking redirects are used. Real film bookings show an unavailable status until an authorised inventory integration exists.
