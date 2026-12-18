# TSMO Plan website

Project website for the Connecting Tahoe: Transportation Systems Management and Operations (TSMO) Plan. It replaces the TSMO StoryMap.

## Files

| Path | Purpose |
|---|---|
| `index.html` | The page: copy, styles, and scripts |
| `config/site-config.js` | Links, documents, schedule dates, contact, and images |
| `assets/img/` | Logo, favicon, and photos |

## Common updates

- **Publish a document:** set its `url` in `config/site-config.js`. The card changes from a status label to a link.
- **Change the schedule:** edit `when`, `from`, and `to` in `config/site-config.js`. The "We are here" marker follows today's date.
- **Add a photo credit:** fill in `credit` for that image in `config/site-config.js`.
- **Replace a photo:** save the file in `assets/img/`, then update `src` and `alt` in `config/site-config.js`.

## Before the StoryMap is retired

The `hero` photo loads from the StoryMap item. Save a local copy and update its `src` value first.

## Style

Layout and type match the PROTECT site, with a white header so the Connecting Tahoe logo stays readable. Colors are the Connecting Tahoe palette from the TRPA design system. Headings and body text use Open Sans.

## Accessibility

The site must meet WCAG 2.1 Level AA, the standard in the federal ADA Title II web rule: https://www.ada.gov/resources/2024-03-08-web-rule/

- Write alt text for every photo in `config/site-config.js`.
- Check that a PDF is accessible before linking it.
- After a change, test with the keyboard and run an automated checker such as axe.

## Preview

Run `python -m http.server 8000` in this folder, then open `http://localhost:8000`.
