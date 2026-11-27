# NusaStats — Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/surab-max/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/surab-max/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A static national statistics site for **Indonesia**: population, economy, health, education, seven island groups and all 38 provinces, built for the make.fun bounty “Make the best national statistics site”.

Every figure is real and sourced — BPS-Statistics Indonesia, World Bank WDI, UNESCO, WHO, OECD PISA, Destatis and the CIA World Factbook. The Sources page lists all 41 figures with source and year, plus citation guidance and a methods note.

## Pages
- Home — 6 headline indicators, census trend 1961–2025, GDP growth, top-5 provinces, island-group shares
- Population — age donut, census line, searchable / filterable / sortable 38-province table
- Economy — GDP line and growth bars, sector donut, end-use bars, trade, export partners, jobs & poverty
- Health — life expectancy 2020–2024, HDI, physicians and beds
- Education — mean & expected schooling, literacy, enrolment, pupil–teacher ratios, PISA
- Regions — 7 island-group cards and the province explorer
- Province detail — rank, share, density, area, cities + regencies, group comparison chart
- Sources — every figure, its source and year

## Run it
Plain static files under `app/`, no build step, no network request.
```sh
node serve.ts
# open http://localhost:8080
```
Charts are hand-drawn SVG computed in code from `app/data.js`.

## Layout
- `main.ts` — entry program: copies `app/` + `screenshots/` to output and writes `dossier.json`
- `app/` — index.html, style.css, main.js (hash router), views.js, data.js, charts.js, tables.js, format.js
- `vendor/makefun-frontend.ts` — kit library, unchanged
- `screenshots/` — real renders

## License
MIT — see LICENSE.
