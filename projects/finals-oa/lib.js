const RED='#D8281C',INK='#16161A',PAPER='#F4F0E8',BONE='#EADFC6',FLU='#CFE4EC',YEL='#FFE169',GR='#C9C3B6',PINK='#F2C4B8';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);return x<=0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const bump=x=>x<=0||x>=1?0:Math.sin(x*Math.PI);
const f1=x=>(+x).toFixed(1);
// one drawn path. o:{f fill,c colour,w width,o opacity,cap}
const P=(d,k=1,o={})=>{if(k<=0)return'';const w=o.w??8;return(o.f?`<path d="${d}" fill="${o.f}" opacity="${f2(cl(k*2-.7)*(o.o??1))}"/>`:'')+(w?`<path d="${d}" fill="none" stroke="${o.c||INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o.o??1}"${k<1?` pathLength="100" stroke-dasharray="${f1(k*100)} 300"`:(o.da?` stroke-dasharray="${o.da}"`:'')}/>`:'');};
const f2=x=>(+x).toFixed(2);
// several strokes one after another
const D=(k,l)=>{const n=l.length,q=cl(k)*(1+(n-1)*.4);return k<=0?'':l.map((a,i)=>typeof a==='string'?P(a,cl(q-i*.4)):typeof a==='function'?a(cl(q-i*.4)):P(a[0],cl(q-i*.4),a[1])).join('');};
const G=(x,y,s,h,r=0,o=1)=>h&&o>0?`<g transform="translate(${f1(x)} ${f1(y)})${r?` rotate(${f1(r)})`:''}${Array.isArray(s)?` scale(${s.map(f3)})`:s!==1?` scale(${f3(s)})`:''}"${o<1?` opacity="${f2(o)}"`:''}>${h}</g>`:'';
const f3=x=>(+x).toFixed(3);
const X=(x,y,t,k=1,o={})=>k<=0?'':`<text class="${o.ax?'ax':'t'}" x="${f1(x)}" y="${f1(y)}" style="font-size:${o.s||50}px;fill:${o.c||INK};${o.a?'text-anchor:'+o.a:''}" opacity="${f2(cl(k*1.6))}">${t}</text>`;
const C=(x,y,r,k=1,o={})=>P(`M${f1(x-r)} ${f1(y)}a${f1(r)} ${f1(r)} 0 1 1 ${f1(2*r)} 0a${f1(r)} ${f1(r)} 0 1 1 ${f1(-2*r)} 0`,k,o);
const R=(x,y,w,h,k=1,o={})=>P(`M${x} ${y}h${w}v${h}h${-w}Z`,k,o);
const RR=(x,y,w,h,r,k=1,o={})=>P(`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} ${-r} ${r}h${-(w-2*r)}q${-r} 0 ${-r} ${-r}v${-(h-2*r)}q0 ${-r} ${r} ${-r}Z`,k,o);
const LN=(x1,y1,x2,y2,k=1,o={})=>P(`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`,k,o);
const AR=(x1,y1,x2,y2,k=1,o={})=>{const a=Math.atan2(y2-y1,x2-x1),h=o.h||34,q=s=>`${f1(x2-h*Math.cos(a+s))} ${f1(y2-h*Math.sin(a+s))}`;return LN(x1,y1,x2,y2,cl(k*1.3),o)+P(`M${q(.5)}L${f1(x2)} ${f1(y2)}L${q(-.5)}`,cl(k*3-2),o);};
const CV=(x1,y1,cx,cy,x2,y2,k,o={})=>{const a=Math.atan2(y2-cy,x2-cx),h=o.h||30,q=s=>`${f1(x2-h*Math.cos(a+s))} ${f1(y2-h*Math.sin(a+s))}`;return P(`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`,cl(k*1.3),o)+P(`M${q(.5)}L${x2} ${y2}L${q(-.5)}`,cl(k*3-2),o);};
// label with a pointer line. side: where text sits
const LB=(x,y,t,k,px,py,o={})=>k<=0?'':LN(o.a==='end'?x+14:o.a==='start'?x-14:x,y-(o.dy??16),px,py,cl(k*1.5),{w:5,c:o.c})+C(px,py,7,k,{f:o.c||INK,w:0})+X(x,y,t,cl(k*2-.6),{s:o.s||46,...o});
const TICK=(x,y,k,s=1,c=INK)=>G(x,y,s,P('M-30 0L-8 24L36 -30',k,{w:14,c}));
const CROSS=(x,y,k,s=1,c=RED)=>G(x,y,s,P('M-34 -34L34 34',cl(k*2),{w:14,c})+P('M34 -34L-34 34',cl(k*2-1),{w:14,c}));
// tube limb: polyline black outside, fill inside
const TB=(pts,w,f,k=1)=>{if(k<=0)return'';const d='M'+pts.map(p=>f1(p[0])+' '+f1(p[1])).join('L');return P(d,k,{w:w+14})+P(d,k,{w,c:f});};
const fk=(x,y,a,l)=>[x+l*Math.sin(a*Math.PI/180),y+l*Math.cos(a*Math.PI/180)];
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const shake=(t,a,d=.45,m=12)=>t>a&&t<a+d?Math.sin((t-a)*70)*m*(1-(t-a)/d):0;
