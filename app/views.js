import {COUNTRY,PROVINCES,REGIONS,CENSUS,AGE,GDP,SECTORS,ENDUSE,PARTNERS,LIFE,SCHOOL,HEADLINES,SOURCES} from "./data.js";
import {lineChart,barChart,hBars,donut} from "./charts.js";
import {provinceTable} from "./tables.js";
import {fmt,fmtM,slug,totalPop} from "./format.js";
const total=totalPop(PROVINCES);
const card=(v,l,s,href)=>`<a class="stat" href="${href}"><strong>${v}</strong><span>${l}</span><small>${s}</small></a>`;
const note=t=>`<p class="note">${t}</p>`;
export function home(){
  const top=[...PROVINCES].sort((a,b)=>b.pop-a.pop).slice(0,5);
  return `<section class="hero"><p class="kicker">National statistics · Southeast Asia</p><h1>Indonesia in numbers</h1><p class="lead">284.4 million people across 17,000+ islands and 38 provinces — the world's fourth most populous country, explored through real, sourced figures: people, money, health, schools and places.</p><p class="facts">${COUNTRY.capital} is the capital · ${COUNTRY.language} · ${COUNTRY.currency} · Independent ${COUNTRY.independence}</p></section>
  <section class="grid">${HEADLINES.map(h=>card(h[0],h[1],h[2],h[3])).join("")}</section>
  <section class="cols">${lineChart(CENSUS,{label:"Population by census year (millions)",unit:"m",floor:80})}${barChart(GDP.map(g=>[g[0],g[2]]),{label:"GDP growth by year (%)",unit:"%"})}</section>
  <section><h2>Largest provinces</h2>${hBars(top.map(p=>[p.name,+(p.pop/1e6).toFixed(1)]),{unit:"m",label:"Population, millions — top 5 provinces"})}<p><a href="#/population">See all 38 provinces →</a></p></section>
  <section><h2>Where people live</h2><div class="cards">${REGIONS.map(r=>`<article class="rcard"><h3>${r.name}</h3><p><b>${fmtM(r.pop)}</b> people · ${(r.pop/total*100).toFixed(1)}% of Indonesia</p><p>Largest city: ${r.largest}<br>Highest peak: ${r.peak}</p><a href="#/regions">Explore regions →</a></article>`).join("")}</div></section>
  <section class="cols explore"><article><h2>Population</h2><p>Age structure, census growth since 1961, and every province ranked.</p><a href="#/population">Population →</a></article><article><h2>Economy</h2><p>A $1.40 trillion economy growing at 5.03%, its sectors, trade and jobs.</p><a href="#/economy">Economy →</a></article><article><h2>Health & education</h2><p>Life expectancy 74.15 years, HDI 75.02, and 8.85 mean years of schooling.</p><a href="#/health">Health →</a> · <a href="#/education">Education →</a></article></section>
  ${note("Every figure on this site is listed with its source and year on the <a href='#/sources'>Sources</a> page.")}`;
}
export function population(){
  return `<h1>Population</h1><p class="lead">Indonesia counted 270.2 million people in the 2020 census and an estimated 284.4 million in mid-2025. About 59.2% live in towns and cities; the median age is 29.8 and fertility is 2.12 births per woman.</p>
  <section class="cols">${lineChart(CENSUS,{label:"Census population (millions)",unit:"m",floor:80})}${donut(AGE,{label:"Age structure, 2024"})}</section>
  <section class="grid">${card("284.4m","Total population","mid-2025 · BPS","#/population")}${card("149 /km²","Density","2023 · World Bank","#/regions")}${card("59.2%","Urban","2024 · World Bank","#/population")}${card("55.6%","Live on Java","computed from provinces","#/regions")}</section>
  <h2>All 38 provinces</h2><p>Search, filter by island group, and sort — then open any province for its detail card.</p>${provinceTable()}`;
}
export function economy(){
  return `<h1>Economy</h1><p class="lead">Gross domestic product was US$1,396 billion in 2024 (US$4.66 trillion at purchasing-power parity), or US$4,925 per person. Growth recovered from −2.07% in 2020 to a steady 5.03% in 2024, with inflation at just 1.57%.</p>
  <section class="cols">${lineChart(GDP.map(g=>[g[0],g[1]]),{label:"GDP, US$ billion",floor:900,color:"#2563eb"})}${barChart(GDP.map(g=>[g[0],g[2]]),{label:"Real GDP growth (%)",unit:"%"})}</section>
  <section class="cols">${donut(SECTORS,{label:"GDP by sector, 2024 (% of value added)"})}${hBars(ENDUSE,{label:"GDP by end use, 2024 (% of GDP)"})}</section>
  <section class="cols"><article><h2>Trade</h2><p>Goods exports <b>US$266.3bn</b> against imports of <b>US$235.2bn</b> in 2024 — a surplus of US$31.1bn. Foreign direct investment inflows were US$24.25bn.</p>${hBars(PARTNERS,{label:"Export destinations, 2023"})}</article>
  <article><h2>Jobs & poverty</h2><p>Labour force <b>153.05m</b> · Employed <b>145.77m</b> · Unemployed <b>7.28m</b></p><p>Unemployment <b>4.76%</b> (Feb 2025). 59.4% of workers are in informal work; the average employee wage is Rp3.09m a month. Poverty stood at <b>8.57%</b> in September 2024 and the Gini index at 34.4. Government debt was 39.3% of GDP.</p></article></section>`;
}
export function health(){
  return `<h1>Health</h1><p class="lead">Life expectancy has risen every year since 2020, reaching 74.15 years in 2024. Indonesia's Human Development Index (BPS scale) reached 75.02 the same year, up from 72.81 in 2020.</p>
  <section class="cols">${lineChart(LIFE,{label:"Life expectancy at birth (years)",floor:72,color:"#dc2626"})}${barChart([[2020,72.81],[2023,74.39],[2024,75.02]],{label:"Human Development Index (BPS)",color:"#7c3aed"})}</section>
  <section class="grid">${card("74.15","Life expectancy","years · 2024","#/health")}${card("17","Infant mortality","per 1,000 births · 2023","#/health")}${card("5","Physicians","per 10,000 people","#/health")}${card("14","Hospital beds","per 10,000 people","#/health")}${card("75.02","HDI","2024 · BPS","#/health")}${card("47.7%","Forest cover","of land area · 2023","#/sources")}</section>
  <p>Improvements are gradual but consistent: +0.78 years of life expectancy in four years, alongside rising schooling and living standards captured in the HDI.</p>`;
}
export function education(){
  return `<h1>Education</h1><p class="lead">Adults average 8.85 years of schooling, while a child starting school today can expect 13.21 years. Adult literacy is 96% and primary completion is 98.9%, though the OECD PISA reading score of 365 shows learning quality still lags enrolment.</p>
  <section class="cols">${lineChart(SCHOOL.map(s=>[s[0],s[2]]),{label:"Expected years of schooling",floor:12,color:"#0891b2"})}${lineChart(SCHOOL.map(s=>[s[0],s[1]]),{label:"Mean years of schooling (age 25+)",floor:8,color:"#65a30d"})}</section>
  <section class="grid">${card("96%","Adult literacy","2020 · UNESCO","#/education")}${card("44.9%","Tertiary enrolment","gross · 2023","#/education")}${card("98.9%","Primary completion","2025 · World Bank","#/education")}${card("20 / 21","Pupil–teacher ratio","primary / secondary","#/education")}${card("365","PISA reading","age 15 · OECD","#/education")}${card("1.3%","Education spending","of GDP · 2023","#/education")}</section>`;
}
export function regions(){
  return `<h1>Regions</h1><p class="lead">Seven island groups, 38 provinces, 514 regencies and cities. Java holds 55.6% of the people on about 7% of the land — Jakarta alone packs over 16,000 people into each square kilometre.</p>
  <div class="cards">${REGIONS.map(r=>{const ps=PROVINCES.filter(p=>p.region===r.name); return `<article class="rcard"><h3>${r.name}</h3><p><b>${fmt(r.pop)}</b> people · ${(r.pop/total*100).toFixed(1)}%</p><p>${ps.length} provinces · Largest city ${r.largest}<br>Highest peak: ${r.peak}</p></article>`}).join("")}</div>
  <h2>Province explorer</h2>${provinceTable()}`;
}
export function provinceDetail(nameSlug){
  const p=PROVINCES.find(x=>slug(x.name)===nameSlug);
  if(!p) return `<h1>Province not found</h1><p><a href="#/regions">Back to regions →</a></p>`;
  const rank=[...PROVINCES].sort((a,b)=>b.pop-a.pop).indexOf(p)+1;
  const peers=PROVINCES.filter(x=>x.region===p.region).sort((a,b)=>b.pop-a.pop).slice(0,5);
  return `<p><a href="#/regions">← All regions</a></p><h1>${p.name}</h1><p class="lead">${p.local} — capital ${p.capital}, in the ${p.region} group.</p>
  <section class="grid">${card("#"+rank,"Population rank","of 38 provinces","#/regions")}${card(fmt(p.pop),"Population","mid-2025 · BPS","#/population")}${card((p.pop/total*100).toFixed(2)+"%","Share of Indonesia","computed","#/regions")}${card(fmt(p.density),"Density per km²","computed from area","#/regions")}${card(fmt(p.area)+" km²","Land area","BPS","#/regions")}${card(String(p.cities+p.regencies),"Cities + regencies",`${p.cities} cities · ${p.regencies} regencies`,"#/regions")}</section>
  <h2>Compared with its group</h2>${hBars(peers.map(x=>[x.name,+(x.pop/1e6).toFixed(2)]),{unit:"m",label:`Largest provinces in ${p.region} (millions)`})}
  <p>${p.name} is ${rank===1?"Indonesia's most populous province":rank<=5?"one of Indonesia's five largest provinces":"rank "+rank+" of 38 by population"}. Its density of ${fmt(p.density)} per km² compares with a national average near 149 per km².</p>`;
}
export function sources(){
  return `<h1>Sources & methods</h1><p class="lead">All ${SOURCES.length} figures used on this site, with source and year. No figure is invented; computed shares and densities are derived from the province table and labelled as computed.</p>
  <div class="tablewrap"><table><thead><tr><th>Figure</th><th>Value</th><th>Source</th><th>Year</th></tr></thead><tbody>${SOURCES.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td></tr>`).join("")}</tbody></table></div>
  <h2>How to cite</h2><p>Cite the original source (BPS, World Bank, etc.) and year shown above, not this site alone. Note: BPS and World Bank population totals differ slightly by method and reference date — this site uses BPS for the headline mid-2025 total (284.4m) and World Bank WDI for internationally comparable series.</p>
  <h2>Methods note</h2><p>Province populations sum to ${fmt(total)}. Island-group totals use the same province-level sum. Java's share (${(REGIONS[0].pop/total*100).toFixed(1)}%) is computed, not copied.</p>`;
}
