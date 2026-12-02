# Bilal Real Estate — demo site

Pitch demo for **Bilal Real Estate** (Instagram `bilal.real.estate`): luxury apartments, villas and investments in Lebanon.

Static HTML/CSS/JS, no build step. Open `index.html` or deploy the folder as-is.
Arabic is the default language (like his posts); the header button switches to English.

## Structure

| Path | What |
|---|---|
| `index.html` | Views: Home, Properties, Listing, About, Contact (hash routing) |
| `assets/css/site.css` | Design: blue-hour sky gradient, gold hairlines, poster cards in his post layout |
| `assets/js/data.js` | `BR_MEDIA`, `BR_LISTINGS`, `BR_CONTACT`, `BR_STORY` — edit listings here |
| `assets/js/i18n.js` | Arabic dictionary (keys = English text) + language switch |
| `assets/js/site.js` | Routing, filters, poster cards, story player, listing pages, lightbox, map, WhatsApp forms, intro |
| `assets/media/` | Photos (WebP + 1100px versions + tiny blur-up previews) |
| `assets/img/` | Icon + share image |

## Content to swap in

- **Listings**: the 6 real ones come from his posts (type, area, size). Prices, rooms and floors aren't in the posts, so they show "Price on request" — add `price`, and the site shows it.
- **Photos**: sharp stock photos stand in until he sends his own. The Bchamoun land uses a drawn gold contour map.
- **Villa with a private pool** is a sample (`sample: true`, tagged "Sample").
- **Story** ("These signs made me think twice"): the slide text was written for the demo — replace it with his real carousel slides in `BR_STORY` and `i18n.js`.

All forms open WhatsApp to +961 81 319 319 with the message pre-filled.
