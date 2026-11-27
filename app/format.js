export const fmt=n=>n.toLocaleString("en-US");
export const fmtM=n=>n>=1e6?(n/1e6).toFixed(1)+"m":n>=1e3?(n/1e3).toFixed(1)+"k":String(n);
export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
export const totalPop=ps=>ps.reduce((s,p)=>s+p.pop,0);
