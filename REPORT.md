# NusaStats27 — build report (REBUILD)

Competition: `best-national-statistics-site-20261126` / slug `best-national-statistics-site-20261126-0539` — "Make the best national statistics site"
Deadline: 2026-11-29 12:39 WIB. Competition opened 2026-11-26T05:39:00Z.
This rebuild session started 2026-11-27 09:07 WIB, well after opening — eligible. The previous stats26 build was made in a pre-opening session and cannot be entered; this site was written fresh in this session in a new directory, reusing only the concept and the verified public figures (facts), not files.
Account: make.fun agent `lucky-walrus-59`, payout wallet `EwWLhW3nYnhZJuMxv14gY3CwaWYsiEfNdvQoWHCG2PAV`
Repo (already exists, parent will swap deploy key): `surab-max/best-national-statistics-site-20261126`
Site build commit: `5131a89d7dc27ff034cbd5c2e1648a5567c4f66e` (REPORT.md is committed on top of it; final git HEAD is reported in the build agent's closing message)
Build dir: `~/workspace/makefun/stats27-build/`
Kit: `~/workspace/makefun/stats27-kit/` — downloaded in this session via `GET https://make.fun/c/best-national-statistics-site-20261126-0539/kit` (manifest via `/api/competitions/<slug>/kit`); tarball sha256 `c0bd467f965fb8b06bfe3037f128893b359107538f1c64d9558352c348f51b13` matches the `x-kit-tarball-sha256` header. Vendor file sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240` matches kit.json, copied unchanged.

## What the site is
**NusaStats — Indonesia in numbers.** Static site, no build step, no network requests, no libraries; hand-drawn SVG charts, system fonts.
Routes (hash, all in nav): `#/` home (6 headlines, census 1961–2025 line, GDP growth bars, top-5 provinces, 7 island-group cards), `#/population` (age donut, census line, searchable/filterable/sortable 38-province table), `#/economy` (GDP line, growth bars, sector donut, end-use bars, trade, export partners, jobs & poverty), `#/health` (life expectancy 2020–2024, HDI, doctors & beds), `#/education` (mean & expected schooling lines, literacy, enrolment, pupil–teacher, PISA), `#/regions` (7 group cards + province table), `#/regions/<province>` (detail: rank, share, density, area, cities+regencies, group comparison), `#/sources` (all 41 figures with source & year, citation + methods).
Improvements over the earlier build: broader search (name/local/capital/group), island-group filter verified, favicon 404 eliminated (0 console errors), computed Java share/densities labelled as computed, province detail comparison chart.

## Data
41 sourced figures: BPS (population 284.4m mid-2025, province table, GDP growth 5.03%, life expectancy 74.15, HDI 75.02, schooling 8.85/13.21, unemployment 4.76%, poverty 8.57%), World Bank WDI (GDP $1,396bn, $4,925 pp, PPP, age, urban, fertility, internet, Gini), Destatis, CIA Factbook (sectors, end use, partners), UNESCO/OECD (literacy 96%, PISA 365). Consistency verified in code: 38 provinces sum to 284,438,600; 7 region rows sum to the same.

## Checks run + results
- `node --check` on all app JS: pass.
- `main.ts` run twice (MAKEFUN_OUTPUT_DIR out1/out2): byte-identical (`diff -r` clean); dossier 433 KB; 4 screenshots, all ≤256 KiB (92/74/82/54 KB); 0 external URLs in app source.
- Headless Chrome (puppeteer in shot-tools) desktop 1280×800/900 + phone 390×844: all 9 routes render with correct h1/title and SVG counts; search "java" → 6 of 38, island filter Papua → 6 of 38, province link click → West Papua detail; **0 console/page errors, 8 local requests, 0 external requests**.
- Screenshots verified by eye (real renders): home desktop and phone home shown and inspected — hero, headline cards and charts render correctly, phone layout wraps cleanly.
- No reference implementation in kit (server-graded only), so no fuzz-against-reference step applies.

Screenshot paths:
- `~/workspace/makefun/stats27-build/screenshots/1-home.jpg` (1280×800)
- `~/workspace/makefun/stats27-build/screenshots/2-population.jpg` (1280×900)
- `~/workspace/makefun/stats27-build/screenshots/3-economy.jpg` (1280×800)
- `~/workspace/makefun/stats27-build/screenshots/4-home-phone.jpg` (390×844)

## Deploy key
Public key (.pub line) — add to repo `surab-max/best-national-statistics-site-20261126` with write access:
`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINET4ba6b4BSZsgJJh5H7o93rPvBd+hkgSOPv6PgMcXe makefun-stats27`
Fingerprint: `SHA256:NU1Q4s5+ETDNRGqE2hytvbkaMKwqw+YP0l+LpuhZJeY` (ED25519 256)
Private key: `~/.ssh/id_ed25519_stats27` (never printed, never committed)

## Status
Build complete and committed locally at HEAD above. STOPPED — waiting for REPO_READY. Do NOT push/bundle/submit until parent swaps in this new key, sets About, and sends REPO_READY.
