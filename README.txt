# My Journal — GitHub Pages upload files

This package contains the updated `script.js` and the new `data.yml`.

## Upload
1. Open the root folder of your existing GitHub Pages repository.
2. Replace the existing `script.js` with the one in this package.
3. Add `data.yml` to the same folder as `index.html`.
4. Commit and push the changes.

Do not delete or replace your existing `index.html`, `style.css`, or `assets` folder.

## Important
This version expects the existing `index.html` to contain:
- `id="page-title"`
- `id="page-subtitle"`
- `id="page-content"`
- `id="paper-scroll"`
- `id="page-number"`
- tab elements with class `index-tab` and `data-page="schedule|calendar|memories|notes"`
- a loaded js-yaml library exposed as `window.jsyaml`

These are the elements used by the YAML-powered script you provided. If your current page already loads this version, no `index.html` change is needed.

## Edit the calendar
In `data.yml`, change:
- `year`: calendar year
- `month`: 1 to 12
- `markedDates`: day numbers to show in orange
- `comingUp`: upcoming events

The calendar automatically calculates weekdays and the number of days in the selected month.
