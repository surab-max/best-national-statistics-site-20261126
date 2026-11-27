import {home,population,economy,health,education,regions,provinceDetail,sources} from "./views.js";
import {wireTable} from "./tables.js";
const app=document.getElementById("app");
const titles={ "":"NusaStats — Indonesia in numbers",population:"Population — NusaStats",economy:"Economy — NusaStats",health:"Health — NusaStats",education:"Education — NusaStats",regions:"Regions — NusaStats",sources:"Sources — NusaStats"};
function route(){
  const hash=location.hash.replace(/^#\/?/,""); const parts=hash.split("/");
  let html, key=parts[0]||"";
  if(parts[0]==="regions"&&parts[1]){ html=provinceDetail(parts.slice(1).join("-")); document.title="Province — NusaStats"; }
  else if(key===""||key==="home") html=home();
  else if(key==="population") html=population();
  else if(key==="economy") html=economy();
  else if(key==="health") html=health();
  else if(key==="education") html=education();
  else if(key==="regions") html=regions();
  else if(key==="sources") html=sources();
  else html=`<h1>Page not found</h1><p><a href="#/">Go home →</a></p>`;
  if(titles[key]!==undefined && !(parts[0]==="regions"&&parts[1])) document.title=titles[key];
  app.innerHTML=html;
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#/"+key||(key===""&&a.getAttribute("href")==="#/")));
  wireTable(); window.scrollTo(0,0);
}
addEventListener("hashchange",route); route();
