# Village Finance — Interest Calculator

Static site. Bilingual (English + Telugu). Compounds interest using a
30-day-per-month strategy with day-level leftover accuracy.

## Files

- `index.html` – markup
- `styles.css` – styles
- `js/i18n.js` – English + Telugu dictionaries
- `js/duration.js` – Y/M/D duration (30-day mode, field subtraction with borrow)
- `js/strategies/strategy.js` – base strategy class
- `js/strategies/thirtyDay.js` – the only strategy implemented for v1
- `js/main.js` – wiring
- `CNAME` – custom domain for GitHub Pages

## Interest logic (v1 — 30-day mode)

1. Duration is computed as **years / months / days** by subtracting the date
   fields with borrowing (borrow 30 from months, 12 from years). Total months
   used in the formula = `years * 12 + months`; leftover days are kept
   separate.
2. For each full compounding period of `c` months:
   - `perMonth = openingPrincipal × rate / 100`
   - `interest = perMonth × c`
   - `closing = opening + interest`
3. Leftover period (`leftoverMonths + leftoverDays`):
   - `perMonth = openingPrincipal × rate / 100`
   - `monthsInterest = perMonth × leftoverMonths`
   - `daysInterest = (perMonth / 30) × leftoverDays`
   - `interest = monthsInterest + daysInterest`

## Run locally

Any static server works. Simplest:

```
python3 -m http.server 8080
```

Then open http://localhost:8080

## Deploy on GitHub Pages

1. Create a public repo on GitHub (e.g. `village-finance`) under
   `Mahendar1548`.
2. Push these files to the `main` branch (root).
3. Repo → Settings → Pages → "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → Save
4. The `CNAME` file (already in this repo) sets the custom domain to
   `villagefinancembabc.click`. If Pages asks you to add it in the UI too,
   type `villagefinancembabc.click` there and enable **Enforce HTTPS** once
   the cert issues (may take a few minutes).

## Point the Spaceship domain at GitHub Pages

In Spaceship DNS for `villagefinancembabc.click`:

- Add four **A** records for the apex (`@`) pointing at GitHub Pages:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- Add one **CNAME** record for `www` → `mahendar1548.github.io`

Wait for DNS to propagate (usually a few minutes, up to 24h). Then visit
`https://villagefinancembabc.click`.

## Extending (Open/Closed)

To add the exact-days strategy later:

1. Create `js/strategies/exactDays.js` extending `InterestStrategy`.
2. Register it in `main.js` (add a mode toggle or a second page).

No changes to the existing `ThirtyDayMonthStrategy` are required.