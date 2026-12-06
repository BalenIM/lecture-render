// node split.js <project> <parts> -> prints JSON [{i,start,end}], cut at beat starts
const fs=require('fs');const h=fs.readFileSync(process.argv[2]+'/index.html','utf8');
const N=+process.argv[3]||7;const D=+h.match(/data-composition-id="[^"]+"[^>]*data-duration="([\d.]+)"/)[1];
let starts=[...h.matchAll(/class="clip (?:beat|brk)[^"]*" data-start="([\d.]+)"/g)].map(m=>+m[1]);
if(starts.length<N*3)starts=[...h.matchAll(/<audio [^>]*data-start="([\d.]+)"/g)].map(m=>+m[1]); // cut at voice segment starts
if(!starts.length)starts=[0];
const cuts=[0];for(let k=1;k<N;k++){const t=k*D/N;cuts.push(starts.reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a));}
cuts.push(D);const out=[];for(let i=0;i<N;i++)out.push({i,start:cuts[i],end:cuts[i+1]});
console.log(JSON.stringify(out));
