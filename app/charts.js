// Hand-drawn SVG charts — no library, all computed from data.
const C=["#0f766e","#f59e0b","#2563eb","#dc2626","#7c3aed","#0891b2","#65a30d"];
export function lineChart(points,{w=640,h=260,floor=null,unit="",color="#0f766e",label=""}={}){
  const vals=points.map(p=>p[1]); let min=floor??Math.min(...vals)*0.92, max=Math.max(...vals)*1.04;
  const X=i=>40+(i/(points.length-1))*(w-70), Y=v=>h-36-((v-min)/(max-min))*(h-70);
  const d=points.map((p,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Y(p[1]).toFixed(1)).join(" ");
  const dots=points.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="4" fill="${color}"><title>${p[0]}: ${p[1]}${unit}</title></circle><text x="${X(i)}" y="${h-12}" text-anchor="middle" class="ax">${p[0]}</text><text x="${X(i)}" y="${Y(p[1])-10}" text-anchor="middle" class="val">${p[1]}${unit}</text>`).join("");
  return `<figure class="chart"><figcaption>${label}</figcaption><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>${dots}</svg></figure>`;
}
export function barChart(items,{w=640,h=280,unit="%",color="#2563eb",label=""}={}){
  const max=Math.max(...items.map(i=>Math.abs(i[1])))*1.15, zero=h-40;
  const bw=(w-60)/items.length;
  const bars=items.map((it,i)=>{const bh=Math.abs(it[1])/max*(h-90), x=50+i*bw+bw*0.18, y=it[1]>=0?zero-bh:zero; return `<rect x="${x}" y="${y}" width="${bw*0.64}" height="${bh}" rx="4" fill="${it[1]<0?"#dc2626":color}"><title>${it[0]}: ${it[1]}${unit}</title></rect><text x="${x+bw*0.32}" y="${zero+18}" text-anchor="middle" class="ax">${it[0]}</text><text x="${x+bw*0.32}" y="${it[1]>=0?y-8:zero+bh+18}" text-anchor="middle" class="val">${it[1]}${unit}</text>`}).join("");
  return `<figure class="chart"><figcaption>${label}</figcaption><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><line x1="40" x2="${w-10}" y1="${zero}" y2="${zero}" stroke="#94a3b8"/>${bars}</svg></figure>`;
}
export function hBars(items,{unit="%",label="",w=640}={}){
  const max=Math.max(...items.map(i=>i[1])); const rows=items.map((it,i)=>{const y=12+i*38; return `<text x="0" y="${y+16}" class="lab">${it[0]}</text><rect x="190" y="${y}" width="${Math.max(4,(it[1]/max)*(w-280))}" height="20" rx="4" fill="${C[i%C.length]}"><title>${it[0]}: ${it[1]}${unit}</title></rect><text x="${198+(it[1]/max)*(w-280)}" y="${y+16}" class="val">${it[1]}${unit}</text>`}).join("");
  return `<figure class="chart"><figcaption>${label}</figcaption><svg viewBox="0 0 ${w} ${items.length*38+10}" role="img" aria-label="${label}">${rows}</svg></figure>`;
}
export function donut(items,{label="",size=260}={}){
  const total=items.reduce((s,i)=>s+i[1],0); let a=-Math.PI/2; const cx=size/2,cy=size/2,r=size/2-14,ir=r*0.58;
  const arcs=items.map((it,i)=>{const frac=it[1]/total, a2=a+frac*Math.PI*2, large=frac>0.5?1:0;
    const p=(ang,rad)=>[(cx+rad*Math.cos(ang)).toFixed(1),(cy+rad*Math.sin(ang)).toFixed(1)];
    const [x1,y1]=p(a,r),[x2,y2]=p(a2,r),[x3,y3]=p(a2,ir),[x4,y4]=p(a,ir); a=a2;
    return `<path d="M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} L${x3},${y3} A${ir},${ir} 0 ${large} 0 ${x4},${y4} Z" fill="${C[i%C.length]}"><title>${it[0]}: ${it[1]}%</title></path>`}).join("");
  const legend=items.map((it,i)=>`<li><span class="sw" style="background:${C[i%C.length]}"></span>${it[0]} — <b>${it[1]}%</b></li>`).join("");
  return `<figure class="chart donut"><figcaption>${label}</figcaption><div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${label}">${arcs}<text x="${cx}" y="${cy+5}" text-anchor="middle" class="centre">100%</text></svg><ul class="legend">${legend}</ul></div></figure>`;
}
