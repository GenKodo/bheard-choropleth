NYC Mental Health Map — B-HEARD Borough Coverage FY22–FY25
Live site: https://genkodo.github.io/bheard-choropleth/
An interactive choropleth map visualizing the expansion of NYC's B-HEARD program — a mental health crisis response initiative that pairs social workers with EMTs instead of police — across NYC boroughs from FY2022 to FY2025.

Research Question
How has B-HEARD mental health response coverage varied across NYC boroughs from FY22 to FY25?

Key Finding
The Bronx consistently received ~50% of all B-HEARD responses despite the program expanding to three additional boroughs over four years. Citywide response rates peaked at 29% in FY24 then dropped back to 22% in FY25 — suggesting that coverage hours, not precinct count, may be the binding constraint on program reach.

Features

Choropleth map — sequential color scale encoding call volume by borough
Year slider — filter from FY22 → FY25 to trace the program's rollout
Metric toggle — switch between Total 911 MH Calls, Eligible Calls, and B-HEARD Responses
Click to zoom — click any borough for a detailed popup with all metrics
Live stats panel — citywide totals update dynamically with each filter


Data
Data extracted from official B-HEARD PDF tables published by the NYC Mayor's Office of Community Mental Health.
Source: mentalhealth.cityofnewyork.us/bheard-data

⚠️ Note: Official data is published as citywide pilot-area totals. Borough-level figures are proportional estimates derived from precinct counts (Bronx ~50%, Manhattan ~20%, Brooklyn ~18%, Queens ~12%). Treat relative patterns, not absolute numbers.


Tech Stack

Leaflet.js — interactive map rendering
CartoDB Dark Matter — base tile layer
NYC Borough Boundaries GeoJSON — spatial join layer
Vanilla JavaScript, HTML, CSS — no build tools required


How to Run Locally
bash# Clone the repo
git clone https://github.com/GenKodo/bheard-choropleth.git
cd bheard-choropleth
# Serve with any local server (required for GeoJSON fetch)
# Option 1: VS Code Live Server extension
# Option 2:
python3 -m http.server 5500
# Then open http://localhost:5500

The map must be served over HTTP — it will not work when opened as a local file:// URL due to browser fetch restrictions.


Author
George Friedlander
Data Visualization — The New School
GitHub: GenKodo
