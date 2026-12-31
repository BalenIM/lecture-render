const T=DATA.cues,END=DATA.END,SHOTS=[],REPS=[],TAGS=[],FX=[];let NOFX=false;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},p=(t,a,d=.6)=>ez((t-a)/d),pi=(t,a,d=.6)=>io((t-a)/d),back=x=>{x=cl(x);return x<=0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k;
const cue=c=>{if(typeof c==='number')return c;const m=/^(\w+)([+-][\d.]+)?$/.exec(c);if(!m||T[m[1]]==null)throw Error('no cue '+c);return T[m[1]]+(+m[2]||0)};
const shot=(a,b,f)=>SHOTS.push([cue(a),cue(b),f]);
// replay an earlier shot beside the slide. box = part of the 1920x1080 picture to show
const rep=(a,b,from,to,box)=>REPS.push([cue(a),cue(b),cue(from),cue(to),box]);
const tag=(a,b,x)=>TAGS.push([cue(a),cue(b),x]);
const fx=(k,c,d)=>{const t=cue(c);FX.push([k,+t.toFixed(3),d||0])};
const n1=x=>(+x).toFixed(1);
const L=(d,k=1,c='',w)=>k<=0?'':k>=1?`<path class="s ${c}" d="${d}"${w?` style="stroke-width:${w}"`:''}/>`:`<path class="s ${c}" d="${d}" pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 200"${w?` style="stroke-width:${w}"`:''}/>`;
const TX=(x,y,t,k=1,c='',sz=54,an)=>k<=0?'':`<text class="t ${c}" x="${n1(x)}" y="${n1(y)}" font-size="${sz}" opacity="${cl(k*2).toFixed(2)}"${an?` style="text-anchor:${an}"`:''}>${t}</text>`;
const sup=(a,b)=>`${a}<tspan font-size=".66em" dy="-.42em">${b}</tspan>`,sbs=(a,b,c='')=>`${a}<tspan font-size=".7em" dy=".22em">${b}</tspan>${c?`<tspan dy="-.15em">${c}</tspan>`:''}`;
const G=(x,y,h,s=1,r=0,o=1)=>o<=0?'':`<g transform="translate(${n1(x)} ${n1(y)}) scale(${(+s).toFixed(3)}) rotate(${n1(r)})"${o<1?` opacity="${(+o).toFixed(2)}"`:''}>${h}</g>`;
const O=(o,h)=>o<=0?'':o>=1?h:`<g opacity="${(+o).toFixed(2)}">${h}</g>`;
const circ=(x,y,r,k=1,c='',f='none',w)=>k<=0?'':`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${f}" class="s ${c}" ${k<1?`pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 200"`:''}${w?` style="stroke-width:${w};fill:${f}"`:` style="fill:${f}"`}/>`;
const cross=(x,y,r,k,c='red',w=14)=>L(`M${x-r} ${y-r}L${x+r} ${y+r}`,k*2,c,w)+L(`M${x+r} ${y-r}L${x-r} ${y+r}`,k*2-1,c,w);
const arrow=(x1,y1,x2,y2,k,c='',w=9,h=26)=>{if(k<=0)return'';const a=Math.atan2(y2-y1,x2-x1),e=(d)=>`${n1(x2-Math.cos(a+d)*h)} ${n1(y2-Math.sin(a+d)*h)}`;return L(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`,k*1.4,c,w)+L(`M${e(.55)}L${n1(x2)} ${n1(y2)}L${e(-.55)}`,k*3.3-2.3,c,w)};
// position along key points [[time,x,y],...]
const kf=(t,K,e=io)=>{if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i],k=e((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}return K[K.length-1].slice(1)};
const wob=(t,i,a=6)=>[Math.sin(t*1.7+i*2.1)*a,Math.cos(t*1.3+i*1.7)*a];
const drop=(x,y,r=26,o=1)=>o<=0?'':`<g transform="translate(${n1(x)} ${n1(y)})" opacity="${o}"><path d="M0 ${-r*1.5}C${r*.5} ${-r*.6} ${r} ${-r*.1} ${r} ${r*.35}A${r} ${r} 0 0 1 ${-r} ${r*.35}C${-r} ${-r*.1} ${-r*.5} ${-r*.6} 0 ${-r*1.5}Z" fill="#fff" stroke="#16161A" stroke-width="8"/></g>`;
// particles: neutral drug B = empty circle, charged BH+ = red plus
const dg=(x,y,plus=0,o={})=>G(x,y,`<circle r="30" fill="#F4F0E8" class="s" style="stroke-width:8;fill:#F4F0E8"/>`+(o.lab?TX(0,13,o.lab,1,plus?'fr':'',30):'')+(plus>0&&!o.lab?`<path class="s red" style="stroke-width:9" d="M${-14*plus} 0H${14*plus}M0 ${-14*plus}V${14*plus}"/>`:''),o.s||1,0,o.o==null?1:o.o);
const na=(x,y,o=1,s=1)=>G(x,y,`<circle r="34" fill="#16161A"/><text class="t" y="10" font-size="28" style="fill:#fff">Na<tspan font-size="20" dy="-9">+</tspan></text>`,s,0,o);
const hp=(x,y,o=1,s=1)=>G(x,y,`<circle r="25" class="s red" style="fill:#F4F0E8;stroke-width:6"/><text class="t fr" y="9" font-size="25">H<tspan font-size="18" dy="-8">+</tspan></text>`,s,0,o);
// needle: tip at x,y pointing along angle (deg)
const syringe=(x,y,r,k,push=0)=>k<=0?'':G(x,y,L('M0 0H120',k*3,'',7)+L('M120 -14V14M120 -34H330V34H120Z',k*2-.4)+L(`M${330} 0H${430-push*90}M${430-push*90} -34V34`,k*3-1.6)+L(`M${lerp(250,150,push)} -32V32`,k*3-1.6),1,r);
const pop=(t,a)=>back((t-a)/.35);
// membrane
const memD=(x0,x1,y,h)=>{let a='';for(let x=x0;x<=x1;x+=46){a+=`M${x+18} ${y}a18 18 0 1 0 -36 0a18 18 0 1 0 36 0M${x-7} ${y+18}q-7 ${h*.16} 0 ${h/2-24}M${x+7} ${y+18}q7 ${h*.16} 0 ${h/2-24}M${x+18} ${y+h}a18 18 0 1 0 -36 0a18 18 0 1 0 36 0M${x-7} ${y+h-18}q7 ${-h*.16} 0 ${-h/2+24}M${x+7} ${y+h-18}q-7 ${-h*.16} 0 ${-h/2+24}`}return a};
const MC={};const mem=(x0,x1,y,h,k=1)=>{if(k<=0)return'';k=Math.min(1,k);const e=x0+(x1-x0)*k,key=[x0,Math.floor(e/46),y,h].join();MC[key]=MC[key]||memD(x0,e,y,h);return`<path class="s" style="stroke-width:6" d="${MC[key]}"/>`};
// nerve wall with one channel. gap: 0 closed..1 open. k draw
const WY=520,WH=170,CX=960;
const chan=(k,gap,cx=CX,y=WY,h=WH,c='')=>{if(k<=0)return'';const g=8+gap*42,f=s=>`M${cx+s*(g+4)} ${y-42}C${cx+s*(g+60)} ${y-70} ${cx+s*(g+112)} ${y-30} ${cx+s*(g+106)} ${y+40}L${cx+s*(g+106)} ${y+h-20}C${cx+s*(g+112)} ${y+h+50} ${cx+s*(g+60)} ${y+h+66} ${cx+s*(g+16)} ${y+h+42}Q${cx+s*(g+44)} ${y+h-20} ${cx+s*g} ${y+h/2}Q${cx+s*(g-2)} ${y+10} ${cx+s*(g+4)} ${y-42}Z`;const F=k>.6?`<path d="${f(-1)}${f(1)}" fill="#E3DBC9"/>`:'';return F+L(f(-1),k*1.3,c)+L(f(1),k*1.3-.3,c)};
const wall=(k,gap,o={})=>mem(20,CX-186,WY,WH,k*1.8)+mem(CX+188,1910,WY,WH,k*1.8-.8)+chan(k*2-.7,gap,CX,WY,WH,o.c)+(o.lab?TX(150,WY-60,'OUTSIDE',k*2-1,'',38)+TX(150,WY+WH+92,'INSIDE',k*2-1,'',38):'');
// molecules
const RING=['r0','r1','r2','r3','r4','r5'];
function mol(name,o){const M=MOL[name],s=o.s||110,k=o.k==null?1:o.k,red=new Set(o.red||[]),vis=o.vis||{},hide=new Set(o.hide||[]),off=o.off||{},f=s*.47;let h='';
 const P=id=>{const a=M.A[id];let x=a.x*s,y=-a.y*s;const g=off[id];if(g){const c=Math.cos((g[2]||0)*Math.PI/180),q=Math.sin((g[2]||0)*Math.PI/180),ox=g[3]||0,oy=g[4]||0;const X=x-ox,Y=y-oy;x=ox+X*c-Y*q+g[0];y=oy+X*q+Y*c+g[1]}return[x,y]};
 const box=id=>{const l=M.A[id].l;if(!l)return null;const n=l.replace('+','').length,W=f*.36,H=f*.46;if(l==='H2N'||l==='HO')return[-W-(n-1)*f*.62-4,W+8,H+6];if(['CH3','NH2','OH'].includes(l))return[-W-8,W+(n-1)*f*.62+4,H+6];const w=n>1?f*.72:W;return[-w-6,w+6,H+6]};
 const clip=(a,b,id)=>{const B=box(id);if(!B)return a;const dx=b[0]-a[0],dy=b[1]-a[1];let u=1;if(dx>0)u=Math.min(u,B[1]/dx);else if(dx<0)u=Math.min(u,B[0]/dx);const v=dy?B[2]/Math.abs(dy):1;u=Math.min(u,v);return[a[0]+dx*u,a[1]+dy*u]};
 const nb=M.B.length,seq=k*(nb+3),seen={};
 M.B.forEach((b,i)=>{const[a,c,od,ty,cx,cy]=b;if(hide.has(a)||hide.has(c))return;const cutx=(!!off[a]!==!!off[c])||(off[a]&&off[c]&&off[a]!==off[c]&&(off[a][5]||off[c][5]));if(cutx&&!(off[a]||off[c])[6])return;
  let q=cl((seq-i)/1.6);const va=vis[a],vc=vis[c];if(va!=null)q=Math.min(q,cl(va*2));if(vc!=null)q=Math.min(q,cl(vc*2));if(q<=0)return;const A=P(a),C=P(c),rc=(red.has(a)&&red.has(c))||red.has(a+'-'+c);const p1=clip(A,C,a),p2=clip(C,A,c);const cs=rc?'red':o.c||'';const dx=C[0]-A[0],dy=C[1]-A[1],ln=Math.hypot(dx,dy),nx=-dy/ln,ny=dx/ln;const w=o.w||Math.max(6,s*.075);
  const ln2=(u,m)=>L(`M${n1(u[0])} ${n1(u[1])}L${n1(m[0])} ${n1(m[1])}`,q,cs,w);
  if(od===2&&ty==='r'){h+=ln2(p1,p2);const ctr=[cx*s,-cy*s];if(!off[a]){const inn=(u,o2)=>{const m=.17;return[u[0]+(ctr[0]-u[0])*m*1.1+(o2[0]-u[0])*.06,u[1]+(ctr[1]-u[1])*m*1.1+(o2[1]-u[1])*.06]};h+=ln2(inn(A,C),inn(C,A))}else{const sd=(ctr[0]*0)||1,D=off[a];const cc=[ctr[0]-(D[3]||0),ctr[1]-(D[4]||0)],cr=Math.cos((D[2]||0)*Math.PI/180),sr=Math.sin((D[2]||0)*Math.PI/180),c2=[(D[3]||0)+cc[0]*cr-cc[1]*sr+D[0],(D[4]||0)+cc[0]*sr+cc[1]*cr+D[1]];const inn=(u,o2)=>[u[0]+(c2[0]-u[0])*.187+(o2[0]-u[0])*.06,u[1]+(c2[1]-u[1])*.187+(o2[1]-u[1])*.06];h+=ln2(inn(A,C),inn(C,A))}}
  else if(od===2){const e=s*.085;h+=ln2([p1[0]+nx*e,p1[1]+ny*e],[p2[0]+nx*e,p2[1]+ny*e])+ln2([p1[0]-nx*e,p1[1]-ny*e],[p2[0]-nx*e,p2[1]-ny*e])}else h+=ln2(p1,p2)});
 const first={};M.B.forEach((b,i)=>{for(const x of[b[0],b[1]])if(first[x]==null)first[x]=i});
 for(const id in M.A){const a=M.A[id];if(!a.l||hide.has(id))continue;let q=cl((seq-(first[id]||0)-.6)/1);if(vis[id]!=null)q=Math.min(q,cl(vis[id]*2-.6));if(q<=0)continue;const[x,y]=P(id);const l=a.l,c=red.has(id)?'fr':'';const t=l==='H2N'?'H<tspan font-size=".7em" dy=".2em">2</tspan><tspan dy="-.14em">N</tspan>':l==='CH3'||l==='NH2'?l.slice(0,-1)+`<tspan font-size=".7em" dy=".2em">${l.slice(-1)}</tspan>`:l==='N+'?'N<tspan font-size=".7em" dy="-.5em" class="fr">+</tspan>':l;
  const end=l==='H2N'||l==='HO',st=['CH3','NH2','OH','N+'].includes(l);h+=TX(end?x+f*.36:st?x-f*.36:x,y+f*.36,t,q,c,n1(f),end?'end':st?'start':'middle')}
 return G(o.x||0,o.y||0,h,1,o.rot||0,o.o==null?1:o.o)}
// centre a molecule in a box: returns {x,y,s}
const fit=(name,cx,cy,w,h,mx=125)=>{const A=Object.values(MOL[name].A);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const v of A){const l=v.l.length>1?.75:.3;a=Math.min(a,v.x-(/^(H2N|HO)$/.test(v.l)?1:l*.6));b=Math.max(b,v.x+(/^(CH3|NH2|OH)$/.test(v.l)?1:l*.6));c=Math.min(c,v.y-.3);d=Math.max(d,v.y+.3)}const s=Math.min(mx,w/(b-a),h/(d-c));return{x:cx-(a+b)/2*s,y:cy+(c+d)/2*s,s}};
const at=(m,name,id)=>{const a=MOL[name].A[id];return[m.x+a.x*m.s,m.y-a.y*m.s]};
// people and body things (only what is needed)
const brain=(x,y,k,s=1,c='')=>G(x,y,L('M-70 40C-120 40 -130 -20 -92 -36C-96 -84 -40 -100 -14 -76C14 -106 74 -92 78 -52C120 -44 122 16 84 28C80 58 30 66 10 46C-10 70 -56 66 -70 40Z',k*1.5,c)+L('M-14 -76C-20 -50 0 -40 -8 -14M-60 -30C-40 -34 -30 -20 -36 0M40 -56C30 -36 50 -26 44 -6M10 46C4 26 20 16 34 20',k*2-1,c,6),s);
const body=(x,y,k,o={})=>G(x,y,L('M0 -250a62 62 0 1 1 -1 0',k*2)+L('M-26 -128L-30 -100C-110 -96 -130 -60 -136 0L-160 170M26 -128L30 -100C110 -96 130 -60 136 0L160 170M-84 -20V200M84 -20V200M-84 200L-70 420M84 200L70 420M-4 230L-16 420M4 230L16 420',k*2-.7)+(o.eyes!=null?(o.eyes?circ(-22,-196,7,1,'','#16161A')+circ(22,-196,7,1,'','#16161A'):L('M-32 -194h18M14 -194h18',1,'',6))+L(o.mouth||'M-16 -160q16 12 32 0',k*2-1,'',6):''),o.s||1);
// time bar and up arrows
const bar=(t,a,len,y,lab,c='',x=560)=>{const k=p(t,a,.8);return L(`M${x} ${y-24}v48`,k*4,c)+L(`M${x} ${y}H${x+len}`,k,c)+L(`M${x+len} ${y-24}v48`,k*4-3,c)+TX(x-30,y+16,lab,k,'',44,'end')};
const up=(x,y,k,lab,o={})=>k<=0?'':arrow(x,y+90,x,y-90*Math.min(1,k),k*2,'red',14,40)+TX(x,y+160,lab,k*2-.6,'',o.sz||46);
const dn=(x,y,k,lab,o={})=>k<=0?'':arrow(x,y-90,x,y+90,k*2,'red',14,40)+TX(x,y+160,lab,k*2-.6,'',o.sz||46);
const lid=(cx,cy,k,flip,s=1,rot=0,o=1)=>k<=0?'':G(cx,cy,`<g transform="scale(1 ${flip?-1:1})"><path d="M-104 34C-100 -44 100 -44 104 34Z" fill="#F4F0E8" opacity="${cl(k*3)}"/>${L('M-104 34C-100 -44 100 -44 104 34',k*2,'red')}${L('M-122 36H122',k*2-.7,'red')}${L('M-18 -30v-16q18 -12 36 0v16',k*2-1,'red')}</g>`,s,rot,o);
// ---- shared pictures
const zz=(x,y,n,k,c='red',s=80,up0=-1)=>{let d=`M${x} ${y}`;for(let i=1;i<=n;i++)d+=`L${n1(x+i*s*.87)} ${n1(y+(i%2?up0*s*.5:0))}`;return L(d,k,c,10)};
const hexa=(x,y,r,k,c='')=>{let d='';for(let i=0;i<6;i++){const a=(30+i*60)*Math.PI/180;d+=(i?'L':'M')+n1(x+Math.cos(a)*r)+' '+n1(y+Math.sin(a)*r)}return L(d+'Z',k*1.2,c)+circ(x,y,r*.56,cl(k*2-1),c,'none',7)};
// the three-part plan: ring - linker - amine
const plan=(x,y,k,o={})=>G(x,y,hexa(-330,0,100,k*3,o.r)+L('M-240 0H-130',k*3-.8)+L('M-130 -62H130V62H-130Z',k*3-1.1,o.l)+(o.lt?TX(0,18,o.lt,k*3-1.6,o.l?'fr':'',50):'')+L('M130 0H232',k*3-1.7)+TX(275,26,'N',k*3-2,o.a?'fr':'',84)+L('M300 -20L362 -58M300 20L362 58',k*3-2.2,o.a),o.s||1);
const beaker=(x,y,k,s=1,lvl=.7)=>G(x,y,(k>0?`<path d="M-140 ${200-360*lvl}H140V170Q140 200 110 200H-110Q-140 200 -140 170Z" fill="#fff" opacity="${cl(k*2-1)}"/>`:'')+L('M-165 -180H-140V170Q-140 200 -110 200H110Q140 200 140 170V-180H165',k*1.3)+L(`M-138 ${200-360*lvl}q35 -14 69 0t69 0t69 0t69 0`,k*2-1,'',6),s);
const heartS=(x,y,k,s=1,c='')=>G(x,y,L('M0 110C-150 10 -140 -100 -66 -100C-24 -100 0 -66 0 -44C0 -66 24 -100 66 -100C140 -100 150 10 0 110Z',k,c),s);
const liver=(x,y,k,s=1,c='')=>G(x,y,L('M-170 20C-190 -80 -60 -110 40 -90C120 -80 190 -60 180 -20C150 0 100 10 60 50C20 100 -40 120 -100 110C-150 100 -165 70 -170 20Z',k*1.2,c)+L('M20 -88C30 -40 20 0 -6 44',k*2-1,c,6),s);
const scis=(x,y,k,open=0,s=1,r=0,c='red')=>k<=0?'':G(x,y,G(0,0,L('M-120 0H60',k*2,c)+circ(94,16,32,k*2-.8,c),1,open)+G(0,0,L('M-120 0H60',k*2,c)+circ(94,-16,32,k*2-.8,c),1,-open),s,r);
const tick=(x,y,k,c='red',s=1)=>G(x,y,L('M-34 2L-8 30L40 -34',k,c,14),s);
const person1=(x,y,k,s=1,sm=1,c='')=>G(x,y,circ(0,-70,44,k*2,c)+L('M-70 90C-70 0 70 0 70 90',k*2-.8,c)+L('M-16 -78v1M16 -78v1',k*2-1,c,10)+L(sm?'M-18 -54q18 14 36 0':'M-18 -46q18 -14 36 0',k*2-1,c,5),s);
const bond=(x,y,k)=>k<=0||k>=1?'':[...Array(8)].map((_,i)=>{const a=i*.785;return L(`M${n1(x+Math.cos(a)*(30+k*60))} ${n1(y+Math.sin(a)*(30+k*60))}L${n1(x+Math.cos(a)*(50+k*90))} ${n1(y+Math.sin(a)*(50+k*90))}`,1,'red',8)}).join('');
// name objects (memory tricks): obj.x(k) drawn round 0,0, about 400 wide
const obj={
 coconut:k=>L('M0 -170C120 -170 180 -80 180 20C180 130 100 190 0 190C-100 190 -180 130 -180 20C-180 -80 -120 -170 0 -170Z',k*1.3)+L('M-60 -150l-14 -30M0 -170v-34M60 -150l14 -30M-150 60l24 -8M150 60l-24 -8M-120 130l22 -14M120 130l-22 -14',k*2-.8,'',6)+TX(0,40,'C=O',k*2-1,'fr ax',130),
 dice:k=>L('M-130 -90L30 -140L160 -80V90L10 160L-130 90Z',k*1.3)+L('M-130 -90L10 -30L160 -80M10 -30V160',k*2-.7)+(k>.7?G(-60,40,`<ellipse rx="26" ry="32" fill="#D8281C"/>`,back((k-.7)/.3)):''),
 clock:(k,o={})=>circ(0,0,180,k*1.3)+[0,3,6,9].map(i=>TX(Math.sin(i*Math.PI/6)*138,-Math.cos(i*Math.PI/6)*138+18,i||12,k*2-.8,i===9&&o.nine?'fr':'',i===9&&o.nine?78:50)).join('')+(k>.6?G(0,0,L('M0 14V-118',1,'red',14),1,o.h==null?-90:o.h):'')+circ(0,0,10,k*2-1,'','#16161A'),
 frame:k=>L('M0 -190L190 -52L118 170H-118L-190 -52Z',k*1.3,'',14)+L('M0 -140L142 -36L88 130H-88L-142 -36Z',k*2-.7,'',6)+TX(0,48,'S',k*2-1,'fr ax',150)+L('M0 -190L-50 -250M0 -190L50 -250M-50 -250H50',k*2-1.2,'',5),
 label:k=>L('M-150 -60H60V170H-150ZM-84 -60V-104H-6V-60',k*1.4)+L('M60 0Q110 -20 128 -60',k*2-.8,'red',6)+G(150,-100,L('M-40 -60H60V60H-40L-70 0Z',k*2-1,'red')+TX(12,20,'+',k*2-1.2,'fr',70)),
 car:(k,o={})=>L('M-200 60H-160M-80 60H80M160 60H210V10C200 -20 150 -24 120 -30L70 -90H-60L-110 -30C-160 -24 -200 -10 -200 20V60',k*1.4)+circ(-120,64,40,k*2-.6)+circ(120,64,40,k*2-.6)+L('M-90 -30H100M4 -88V-30',k*2-.9,'',6)+circ(172,-60,26,k*2-1,'',"none",5)+L('M172 -86V-60L150 -46M172 -60L194 -46',k*2-1.2,'',5),
 trailer:k=>L('M-110 60H-150M-110 -60H110V60H60M-110 -60V60H0',k*1.4,'red')+circ(30,66,32,k*2-.6,'red')+TX(0,16,'N',k*2-1,'fr',64),
 medal:k=>L('M-70 -200L-20 -60M70 -200L20 -60M-110 -200H-30L20 -60M110 -200H30L-20 -60',k*1.4,'red')+circ(0,40,110,k*2-.6)+TX(0,84,'1',k*2-1,'fr ax',130),
 projector:k=>L('M-210 -50H-10V80H-210ZM-10 -20L40 -40V70L-10 50M-180 80V110M-40 80V110',k*1.4)+circ(-150,-86,34,k*2-.6)+circ(-66,-86,34,k*2-.6)+L('M48 -30L170 -130M48 60L170 150',k*2-1,'red',5),
 tetris:(k,q=4)=>[[-100,-100],[0,-100],[-100,0],[0,0]].map(([x,y],i)=>i<q?L(`M${x+4} ${y+4}h92v92h-92Z`,k*2-i*.3,'red'):'').join(''),
 pillow:k=>L('M-170 -90C-60 -120 60 -120 170 -90C190 -30 190 30 170 90C60 120 -60 120 -170 90C-190 30 -190 -30 -170 -90Z',k*1.3,'blu')+L('M-120 -40q30 20 0 50M120 -40q-30 20 0 50',k*2-.8,'blu',6),
 gum:(k,q=4)=>L('M-230 40C-190 10 -150 10 -130 40C-150 70 -200 70 -230 40Z',k*1.4)+[0,1,2,3].map(i=>i<q?circ(-80+i*92,40-(i%2)*26,48,k*2-.5-i*.2,'red'):'').join(''),
 rope:(k,q=3)=>L('M-230 0C-160 -50 -120 50 -60 0S40 -50 100 0S180 40 230 0',k*1.2)+L('M-230 22C-160 -28 -120 72 -60 22S40 -28 100 22S180 62 230 22',k*1.2)+[-130,0,130].map((x,i)=>i<q?circ(x,10,34,k*2-.7-i*.2,'red','#F4F0E8'):'').join(''),
 glove:(k,o={})=>G(0,0,L('M-70 180V60C-150 20 -170 -30 -150 -50C-130 -66 -100 -30 -72 -14V-140C-72 -170 -36 -170 -36 -140V-50V-176C-36 -206 4 -206 4 -176V-50V-160C4 -190 44 -190 44 -160V-40V-120C44 -150 80 -150 80 -120V60L70 180Z',k*1.2,o.c||'')+L('M-74 140H74',k*2-1,o.c||'',6)+(o.t?TX(4,70,o.t,k*2-1,'fr ax',100):'')),
 pony:k=>L('M-150 30C-150 -40 -60 -40 20 -40C50 -60 70 -120 120 -140L150 -110C180 -90 190 -70 180 -56C160 -50 140 -60 130 -50C120 0 100 20 90 40V150M-150 30V150M-110 50V150M60 60V150M-110 50C-60 70 10 70 60 50',k*1.3)+L('M110 -140C70 -130 50 -80 30 -44M-150 10C-190 10 -200 60 -190 100',k*2-.9,'red'),
 cat:k=>L('M-90 -60L-80 -130L-40 -96H40L80 -130L90 -60C100 10 60 50 0 50C-60 50 -100 10 -90 -60Z',k*1.3)+L('M-34 -40v2M34 -40v2',k*2-1,'',16)+L('M0 -14v12q-16 16 -30 4M0 -2q16 16 30 4M-60 -6l-70 -12M-60 6l-70 12M60 -6l70 -12M60 6l70 12',k*2-1,'',5),
 tooth:(k,c='')=>L('M-100 -90C-60 -140 -30 -100 0 -100C30 -100 60 -140 100 -90C130 -30 90 20 80 80C76 130 50 150 40 100C34 60 20 40 0 40C-20 40 -34 60 -40 100C-50 150 -76 130 -80 80C-90 20 -130 -30 -100 -90Z',k,c),
 bottle:(k,o={})=>(k>.5?`<path d="M-90 ${o.lv||-40}H90V170H-90Z" fill="#fff"/>`:'')+L('M-40 -190H40V-130C90 -110 90 -80 90 -60V170H-90V-60C-90 -80 -90 -110 -40 -130Z',k*1.3)+L('M-54 -190H54V-226H-54Z',k*2-.8)};
const ob=(n,x,y,k,s=1,o)=>k<=0?'':G(x,y,obj[n](k,o),s);
// atoms appear with the words: V(t,[[cue,'r0 r1'],...],dur)
const V=(t,a,d=.7)=>{const v={};for(const[c,ids]of a){const k=p(t,cue(c),d);for(const i of ids.split(' '))v[i]=k}return v};
const RG='r0 r1 r2 r3 r4 r5';const sp=x=>x.split(' ');
const off=(ids,dx,dy=0,rot=0,ox=0,oy=0)=>{const o={};if(dx||dy||rot)for(const i of sp(ids))o[i]=[dx,dy,rot,ox,oy];return o};
// a water drop flies to x,y (hits at time a). mode: hit (splash) or bounce
const fly=(t,a,x,y,mode='hit',o={})=>{const d=.7,q=(t-a+d)/d;if(q<0)return'';const x0=o.x0||x+560,y0=o.y0||y-330;if(q<1){const z=q*q;return drop(lerp(x0,x,z),lerp(y0,y,z),32)}const z=t-a;if(mode==='bounce')return drop(x+430*z,y+(y0<y?-1:1)*(520*z-420*z*z),32,cl(1.6-z*1.5));if(z>.35)return'';let h='';for(let i=0;i<6;i++){const g=i*1.05,r=30+z*220;h+=circ(x+Math.cos(g)*r,y+Math.sin(g)*r,9*(1-z/.35),1,'','#16161A')}return h};
const tbar=(t,a,x,y,len,lab,c='',d=.9)=>{const k=p(t,a,d);return L(`M${x} ${y-22}v44`,k*4,c)+L(`M${x} ${y}H${x+len}`,k,c)+L(`M${x+len} ${y-22}v44`,k*4-3,c)+(lab?TX(x-28,y+16,lab,k*2,'',46,'end'):'')};
const card=(x,y,w,h,k,c='')=>k<=0?'':`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="18" fill="#F4F0E8" opacity="${cl(k*3).toFixed(2)}"/>`+L(`M${x-w/2+18} ${y-h/2}H${x+w/2-18}q18 0 18 18V${y+h/2-18}q0 18 -18 18H${x-w/2+18}q-18 0 -18 -18V${y-h/2+18}q0 -18 18 -18Z`,k,c,8);
const H$='H<tspan dy="-.4em" font-size=".7em">+</tspan>',BH$='BH<tspan dy="-.4em" font-size=".7em">+</tspan>',NH2$='NH<tspan font-size=".7em" dy=".2em">2</tspan>';
const flow=(t,x1,y1,x2,y2,k)=>k<=0?'':[0,1,2].map(i=>{const u=((t*.9+i/3)%1);return G(lerp(x1,x2,u),lerp(y1,y2,u),`<circle r="17" fill="#D8281C" opacity="${(Math.sin(u*Math.PI)*k).toFixed(2)}"/><path d="M-9 0H9" stroke="#fff" stroke-width="5"/>`)}).join('');
const PRO={ring:RG+' n1',est:'c1 o1 o2',ch:'c2 c3',am:'n2 c4 c5 c6 c7'},LID={ring:RG+' m1 m2',amd:'n1 c1 o1',ch:'c2',am:'n2 c4 c5 c6 c7'};
const lifeS=(t,a,x,y,n,c)=>[...Array(n)].map((_,i)=>circ(x+i*46,y,15,p(t,a+i*.12,.25),c||'',c?'#D8281C':'#16161A')).join('');
// ---- main
const $=i=>document.getElementById(i);let sig='';
const draw=(t,rp)=>{let h='';for(const[a,b,f]of SHOTS)if(t>=a-.001&&t<b)h+=f(t,rp);return h};
window.prep=()=>{for(const[a,b,f]of SHOTS)f((a+b)/2);};
window.seek=t=>{const LS=DATA.slides[DATA.slides.length-1],sl=DATA.slides.find(s=>t>=s[0]&&t<s[1])||(LS&&T.end!=null&&T.end-LS[1]<.3&&t>=LS[1]?LS:undefined);let h='',tr='',st='none',hx='';
 if(!sl)h=draw(t);else{st='block';const f=DATA.slides[0][0]===sl[0]?p(t,sl[0],.55):1;$('slide').style.transform=`translateX(${((1-f)*-1400).toFixed(0)}px)`;const src='slides/'+sl[2]+'.png';if($('si').getAttribute('src')!==src)$('si').setAttribute('src',src);
  const r=REPS.find(r=>t>=r[0]&&t<r[1])||(t>=LS[1]?REPS[REPS.length-1]:null);if(r){const[a,b,fr,to,[X,Y,W,H]]=r,tt=Math.min(to-.01,fr+(t-a)*Math.max(1,(to-fr)/(b-a-.3))),s=Math.min(570/W,740/H);h=`<g clip-path="url(#rc)"><g transform="translate(${1336+(570-W*s)/2-X*s} ${527-H*s/2-Y*s}) scale(${s.toFixed(4)})">${draw(tt,true)}</g></g>`}
  hx=DATA.marks.filter(m=>m[2]===sl[2]&&m[0]>=sl[0]-.01&&t>=m[0]).map(m=>{const nx=DATA.marks[DATA.marks.indexOf(m)+1],d=m[1]||cl(((nx?nx[0]:sl[1])-m[0])*.5,.4,1.2),j=m[1]&&nx&&nx[1]&&nx[4]===m[4]&&nx[3]>m[3]&&nx[3]-m[3]-m[5]<9?nx[3]-m[3]:m[5]+2;return`<rect x="${m[3]-2}" y="${m[4]-1}" width="${((j+3)*cl((t-m[0])/d)).toFixed(1)}" height="${m[6]+1}" fill="#FFE169"/>`}).join('')}
 let b='';const B=DATA.big.find(x=>t>=x[0]&&t<x[1]);if(B){const mt=B[2].endsWith('^'),x=B[2].replace(/\^$/,'').replace(/\*([^*]+)\*/g,'<i>$1</i>');b=`<b style="--p:${(p(t,B[0],.35)*100).toFixed(0)}%;opacity:${cl((t-B[0])*10).toFixed(2)}">${x}</b>${mt?'<small>memory trick</small>':''}`}
 let s='';const S=DATA.subs.find(x=>t>=x[0]-.02&&t<x[1]);if(S)s=S[2].map(w=>`<span style="opacity:${t>=w[1]-.02?1:0}">${w[0]}</span>`).join('');
 const tg=TAGS.find(x=>t>=x[0]&&t<x[1]),g=1+Math.floor(t*5)%4,n=[h,st,hx,b,s,tg&&tg[2],g].join('|')+(sl?$('slide').style.transform:'');if(n===sig)return false;sig=n;
 $('tb').setAttribute('seed',g);$('cam').innerHTML=h;$('slide').style.display=st;$('hl').innerHTML=hx;$('big').innerHTML=b;$('sub').innerHTML=s;$('tag').style.display=tg&&!sl?'block':'none';if(tg)$('tag').textContent=tg[2];return true};
