import {PROVINCES} from "./data.js";
import {fmt,slug,totalPop} from "./format.js";
export function provinceTable(id="ptable"){
  const total=totalPop(PROVINCES);
  return `<div class="tools"><label>Search provinces <input id="${id}-q" type="search" placeholder="e.g. Java, Papua, Bali…" aria-label="Search provinces"></label>
  <label>Island group <select id="${id}-r" aria-label="Filter by island group"><option value="">All groups</option>${[...new Set(PROVINCES.map(p=>p.region))].map(r=>`<option>${r}</option>`).join("")}</select></label>
  <label>Sort by <select id="${id}-s" aria-label="Sort provinces"><option value="pop">Population ↓</option><option value="name">Name A–Z</option><option value="density">Density ↓</option><option value="area">Area ↓</option></select></label>
  <p id="${id}-count" class="count" aria-live="polite"></p></div>
  <div class="tablewrap"><table><thead><tr><th>#</th><th>Province</th><th>Capital</th><th>Group</th><th>Population</th><th>Share</th><th>Density /km²</th><th>Area km²</th></tr></thead><tbody id="${id}-body"></tbody></table></div>`;
}
export function wireTable(id="ptable"){
  const q=document.getElementById(id+"-q"), r=document.getElementById(id+"-r"), s=document.getElementById(id+"-s"), body=document.getElementById(id+"-body"), count=document.getElementById(id+"-count");
  if(!body) return; const total=totalPop(PROVINCES);
  function render(){
    let rows=PROVINCES.filter(p=>(!r.value||p.region===r.value)&&(!q.value||(p.name+" "+p.local+" "+p.capital+" "+p.region).toLowerCase().includes(q.value.toLowerCase())));
    rows.sort((a,b)=>s.value==="name"?a.name.localeCompare(b.name):s.value==="density"?b.density-a.density:s.value==="area"?b.area-a.area:b.pop-a.pop);
    body.innerHTML=rows.map((p,i)=>`<tr><td>${i+1}</td><td><a href="#/regions/${slug(p.name)}">${p.name}</a><br><small>${p.local}</small></td><td>${p.capital}</td><td>${p.region}</td><td><b>${fmt(p.pop)}</b></td><td>${(p.pop/total*100).toFixed(1)}%</td><td>${fmt(p.density)}</td><td>${fmt(p.area)}</td></tr>`).join("")||`<tr><td colspan="8">No province matches that search.</td></tr>`;
    count.textContent=`Showing ${rows.length} of 38 provinces`;
  }
  [q,r,s].forEach(el=>el&&el.addEventListener("input",render)); render();
}
