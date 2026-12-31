// ---------- KNEE, front view, centre = joint line. about 640 x 700 ----------
// o: k draw, cart 0..1, crack, spur, bulge, red (synovium), fluid, frag, vess, tilt, fray, swell, cap, hideF
function knee(o={}){const k=o.k??1,ca=o.cart??1,g=(1-ca)*30,sw=(o.swell||0)*16,b=(o.bulge||0)*70,w=mix(3,30,ca)+sw;let h='';
 const F='M-78 -340C-82 -230 -112 -190 -192 -142C-238 -104 -226 -22 -150 -12C-92 -6 -60 -30 0 -60C60 -30 92 -6 150 -12C226 -22 238 -104 192 -142C112 -190 82 -230 78 -340',Tb='M-78 352C-82 250 -112 196 -190 138C-226 106 -222 62 -190 56C-120 50 -60 52 0 40C60 52 120 50 190 56C222 62 226 106 190 138C112 196 82 250 78 352';
 const cf='M-212 -66C-206 -26 -182 -11 -150 -9C-92 -4 -60 -27 0 -57C60 -27 92 -4 150 -9C182 -11 206 -26 212 -66',ct='M-198 60C-120 52 -60 54 0 43C60 54 120 52 198 60';
 const kc=o.kc??k,kf=o.kf??k;
 if((o.fluid??1)>0)h+=P(`M-206 -118C${-292-b} -60 ${-292-b} 80 -206 130C-100 60 100 60 206 130C${292+b} 80 ${292+b} -60 206 -118C100 -40 -100 -40 -206 -118Z`,1,{f:FLU,w:0,o:(o.fluid??1)*(kf>.5?1:kf*2)});
 const caps=s=>`M${s*208} -152C${s*(300+b)} -66 ${s*(300+b)} 92 ${s*208} 148`,syn=s=>`M${s*216} -122C${s*(276+b)} -56 ${s*(276+b)} 78 ${s*216} 122`;
 const ks=o.ks??k,kp=o.kp??k;
 h+=P(syn(-1),ks,{w:12+(o.red||0)*12,c:o.red?RED:'#D9A79A'})+P(syn(1),ks,{w:12+(o.red||0)*12,c:o.red?RED:'#D9A79A'});
 h+=P(caps(-1),kp,{w:9})+P(caps(1),kp,{w:9});
 const fem=P(F,k,{f:o.boneF||BONE,w:9})+(o.vess?D(o.vess,[['M-40 -250C-60 -180 -110 -150 -120 -70',{c:RED,w:6}],['M30 -260C50 -190 100 -140 118 -66',{c:RED,w:6}],['M-86 -150C-60 -120 -60 -90 -66 -62',{c:RED,w:5}],['M80 -160C62 -120 60 -90 52 -66',{c:RED,w:5}]]):'')
  +(kc>0?P(cf,kc,{w:w+9})+P(cf,kc,{w:Math.max(1,w-5),c:'#fff'}):'')+(o.crack?D(o.crack,[['M-150 0l10 -20l-16 -14l14 -18',{w:6,c:RED}],['M130 0l-8 -18l16 -14l-10 -16',{w:6,c:RED}],['M-92 -8l8 -18l-10 -10',{w:5,c:RED}]]):'')
  +(o.fray?Array.from({length:14},(_,i)=>{const s=i<7?-1:1,x=s*(70+(i%7)*19),y=-14-(i%7<2?14-(i%7)*8:0)-(i%7>5?6:0);return P(`M${x} ${y}q${s*6} ${14*o.fray} ${-s*4} ${26*o.fray}`,1,{w:4,c:RED});}).join(''):'');
 const tib=P(Tb,k,{f:o.boneT||BONE,w:9})+(kc>0?P(ct,kc,{w:w+7})+P(ct,kc,{w:Math.max(1,w-6),c:'#fff'}):'')+(o.vess?D(o.vess,[['M-50 280C-60 200 -110 150 -116 92',{c:RED,w:6}],['M50 280C60 200 110 150 116 92',{c:RED,w:6}]]):'');
 const men=kc>.9&&!o.nomen?P('M-196 46L-130 34L-196 16Z',1,{f:'#D8CDB6',w:6})+P('M196 46L130 34L196 16Z',1,{f:'#D8CDB6',w:6}):'';
 const sp=o.spur?[[-214,-92,-1,-.2],[214,-92,1,-.2],[-212,96,-1,.25],[212,96,1,.25]].map(([x,y,s,v])=>G(x,y+(y<0?g:0),o.spur,P(`M${-s*14} -26C${s*34} -40 ${s*62} ${v*60-8} ${s*30} 14C${s*14} 26 ${-s*8} 28 ${-s*14} 26`,1,{f:o.spurRed?RED:o.boneT||BONE,w:9}))).join(''):'';
 h+=G(0,g*1.0,1,fem,o.tilt||0)+men+tib+sp;
 if(o.frag)h+=[[-240,-20],[236,10],[-248,40],[244,-40],[-228,72],[230,64]].map(([x,y],i)=>G(x+Math.sin((o.t||0)*1.4+i*2)*10,y+Math.cos((o.t||0)*1.1+i)*10,o.frag,P('M-13 -6L2 -13L13 4L-3 11Z',1,{f:'#fff',w:5}),i*50+(o.t||0)*20)).join('');
 return h;}
// ---------- LIMB side view: thigh + shin with hinge ----------
function leg(o){const a=o.a||0,k=o.k??1;const h=[0,0],n=fk(0,0,o.h||0,250),f=fk(n[0],n[1],(o.h||0)-a,250);return TB([h,n,f],70,'#fff',k)+TB([f,[f[0]+70,f[1]+8]],38,'#fff',k)+(o.red?C(n[0],n[1],44+(o.pul||0)*10,1,{f:RED,w:0,o:.28*o.red})+C(n[0],n[1],22,1,{f:RED,w:0,o:o.red}):'');}
// ---------- MAM KARIM. origin = feet centre, about 560 tall. facing right ----------
// o: lh,lk,rh,rk leg angles; la,le,ra,re arm; lean; red; face ok|pain|happy|think|sleep; old; cane; sit
function man(o={}){const k=o.k??1,L1=118,L2=112,lean=o.lean||0;const lh=o.lh||0,lk=o.lk||0,rh=o.rh||0,rk=o.rk||0;
 const leglen=(h,n)=>L1*Math.cos(h*Math.PI/180)+L2*Math.cos((h-n)*Math.PI/180);const hy=-(o.hy??Math.max(leglen(lh,lk),leglen(rh,rk)))-14,hip=[0,hy];
 const lg=(h,n,red,x0,c)=>{const a=[hip[0]+x0,hy],b=fk(a[0],a[1],h,L1),f=fk(b[0],b[1],h-n,L2);return TB([a,b,f],40,c,k)+TB([f,[f[0]+34,f[1]+4]],22,INK,k)+(red&&k>.6?C(b[0],b[1],34+5*Math.sin((o.t||0)*8),1,{f:RED,w:0,o:.3*red})+C(b[0],b[1],17,1,{f:RED,w:0,o:red}):'');};
 const sh=fk(hip[0],hip[1]-10,180-lean,140),hd=fk(sh[0],sh[1],180-lean*.6,64);let h='';
 const arm=(a,e,x,c)=>{const s=[sh[0]+x,sh[1]+18],b=fk(s[0],s[1],a,78),f=fk(b[0],b[1],a+e,74);return{h:TB([s,b,f],28,c,k)+C(f[0],f[1],15,k,{f:'#F0D9C0',w:7}),f};};
 const A=arm(o.la??-14,o.le??18,-10,'#E4DDCD'),B=arm(o.ra??16,o.re??24,12,'#fff');
 h+=A.h+lg(lh,lk,o.redL,-8,'#8F8A7E')+lg(rh,rk,o.red,8,'#A9A396');
 h+=TB([[hip[0],hip[1]-4],[sh[0],sh[1]+22]],86,'#fff',k)+P(`M${f1(hip[0]-44)} ${f1(hip[1]-4)}Q${f1(hip[0])} ${f1(hip[1]+12)} ${f1(hip[0]+44)} ${f1(hip[1]-6)}`,k,{w:16,c:RED});
 if(o.cane&&o.caneB!==1){h+=LN(B.f[0],B.f[1],B.f[0]+18,-4,o.cane,{w:13})+P(`M${f1(B.f[0]-22)} ${f1(B.f[1]+4)}q0 -24 20 -22q12 2 6 20`,o.cane,{w:12});}
 if(o.ham)h+=G(B.f[0],B.f[1],.8,P('M0 26V-120',o.ham,{w:22})+P('M0 26V-120',o.ham,{w:10,c:'#B98A5A'})+P('M-66 -112H66V-164H-66Z',o.ham,{f:GR,w:9}),90-(o.ra??16)-(o.re??24));
 h+=B.h;
 const f=o.face||'ok',hr=o.old?'#fff':INK;let fc=C(0,0,52,k,{f:'#F0D9C0',w:9});
 if(k>.6){fc+=o.fem?P('M-62 44C-84 -50 -34 -88 6 -84C50 -80 68 -40 56 -6C40 -44 6 -50 -18 -36C-34 -14 -30 22 -14 50C-10 78 -60 80 -62 44Z',1,{f:PINK,w:8}):o.nom?P('M-54 -4C-64 -62 -22 -84 8 -78C40 -76 60 -48 52 -22C30 -40 -10 -44 -30 -26C-34 -10 -44 0 -54 -4Z',1,{f:INK,w:6}):P('M-54 -14C-60 -62 -22 -82 4 -78C38 -78 62 -52 54 -16C30 -30 -24 -32 -54 -14Z',1,{f:'#fff',w:8})+P('M-46 -34C-14 -52 24 -50 50 -30M-34 -54C-8 -66 20 -64 40 -48',1,{w:5});
  fc+=f==='sleep'?P('M6 -2h14M34 -2h12',1,{w:6}):f==='pain'?P('M4 -10l14 8l-14 6M48 -10l-12 8l12 6',1,{w:5}):C(16,-2,5,1,{f:INK,w:0})+C(40,-2,5,1,{f:INK,w:0});
  if(f==='pain')fc+=P('M0 -20l18 6M52 -20l-14 6',1,{w:6});if(f==='think')fc+=P('M4 -18l18 -4M34 -18h14',1,{w:6});
  if(!o.fem&&!o.nom)fc+=P('M2 20C10 10 24 12 28 18C32 12 46 10 52 18C44 28 34 26 28 22C20 28 10 28 2 20Z',1,{f:hr,w:5});
  fc+=f==='pain'?P('M18 38q10 -10 20 0',1,{w:6}):f==='happy'?P('M14 32q14 14 28 -2',1,{w:6}):P('M20 36h18',1,{w:6});}
 h+=G(hd[0],hd[1],1,fc,lean*.5);return h;}
const walk=(t,o={})=>{const s=Math.sin(t*(o.v||5)),c=Math.cos(t*(o.v||5)),m=o.m||1;return man({t,rh:24*s*m,rk:Math.max(0,c)*42*m,lh:-24*s*m,lk:Math.max(0,-c)*42*m,la:22*s,ra:-22*s,le:20,re:20,...o});};
const sit=(o={})=>P('M-70 -140H60M-70 -330V0M52 -140V0',o.kc??1,{w:14})+man({rh:84,rk:80,lh:78,lk:76,hy:132,ra:40,re:40,...o});
// ---------- CHONDRO the cell ----------
function chondro(o={}){const t=o.t||0,m=o.mood||'ok',k=o.k??1,wob=Math.sin(t*3)*3*(o.still?0:1);if(k<=0)return'';let h='';const run=o.run||0,s=Math.sin(t*14)*run;
 h+=P(`M-26 58L${-30+s*26} 100h-14M26 58L${30-s*26} 100h14`,k,{w:9});
 h+=P(`M-66 10Q-100 ${20+s*20} -104 ${50-s*30}`,k,{w:9})+(o.bucket===0?P('M66 10Q100 -10 110 -44',k,{w:9}):P(`M66 10Q100 ${10+s*16} 112 40`,k,{w:9})+G(112,42,1,P('M-26 0L-18 46H18L26 0ZM-26 0Q0 -26 26 0',k,{f:'#fff',w:8})+(o.bucket?P('M-22 6H22',1,{w:10,c:RED}):''),s*10));
 h+=P(`M-72 ${wob}C-76 -50 -36 -72 2 -72C44 -72 78 -44 74 2C74 46 36 70 -2 68C-44 68 -72 42 -72 ${wob}Z`,k,{f:o.grey?'#DDD8CC':PINK,w:9});
 h+=P('M-62 -44C-56 -92 52 -96 62 -44C30 -58 -30 -58 -62 -44Z',k,{f:YEL,w:8});
 if(k>.6)h+=m==='dead'?P('M-34 -14l16 16M-18 -14l-16 16M18 -14l16 16M34 -14l-16 16M-14 34q14 -12 28 0',1,{w:7}):C(-24,-6,7,1,{f:INK,w:0})+C(24,-6,7,1,{f:INK,w:0})+(m==='tired'?P('M-38 -20l24 8M38 -20l-24 8M-16 32q16 -12 32 0',1,{w:7})+P('M58 -26q14 18 2 26q-12 -6 -2 -26',1,{f:FLU,w:5}):m==='happy'?P('M-20 18q20 26 40 0',1,{f:'#fff',w:7}):m==='wow'?C(0,28,11,1,{f:INK,w:0}):P('M-14 26h28',1,{w:7}));
 return h;}
// ---------- small things ----------
const drop=(r=26,o={})=>P(`M0 ${-r*1.5}C${r*.5} ${-r*.6} ${r} ${-r*.1} ${r} ${r*.35}A${r} ${r} 0 0 1 ${-r} ${r*.35}C${-r} ${-r*.1} ${-r*.5} ${-r*.6} 0 ${-r*1.5}Z`,o.k??1,{f:o.f||'#fff',w:o.w??8,c:o.c});
const hinge=(a,k=1)=>P('M-190 -50H0V50H-190Z',k,{f:'#fff',w:9})+G(0,0,1,P('M0 -50H190V50H0Z',k,{f:'#fff',w:9}),-a)+C(0,0,30,k,{f:YEL,w:9})+C(-140,0,9,k,{f:INK,w:0})+C(-80,0,9,k,{f:INK,w:0});
const weight=(k=1,tx='')=>P('M-60 60L-44 -30H44L60 60Z',k,{f:GR,w:9})+P('M-22 -30a22 22 0 1 1 44 0',k,{w:9})+X(0,40,tx,k,{s:40});
function clock(o={}){const k=o.k??1,r=150,min=o.min||0;let h=C(0,0,r,k,{f:'#fff',w:12});if(k>.5){if(o.arc)h+=P(`M0 0L0 ${-r+16}A${r-16} ${r-16} 0 ${o.arc>30?1:0} 1 ${f1(Math.sin(o.arc*Math.PI/30)*(r-16))} ${f1(-Math.cos(o.arc*Math.PI/30)*(r-16))}Z`,1,{f:o.ac||YEL,w:0});for(let i=0;i<12;i++){const a=i*Math.PI/6;h+=LN(Math.sin(a)*122,-Math.cos(a)*122,Math.sin(a)*136,-Math.cos(a)*136,1,{w:i%3?6:10});}const a=min*Math.PI/30;h+=LN(0,0,Math.sin(a)*108,-Math.cos(a)*108,1,{w:9,c:RED});const q=(o.hr??7)*Math.PI/6+a/12;h+=LN(0,0,Math.sin(q)*70,-Math.cos(q)*70,1,{w:13})+C(0,0,10,1,{f:INK,w:0});}return h;}
const cal=(k=1,a='3',b='MONTHS')=>RR(-120,-100,240,220,16,k,{f:'#fff',w:10})+P('M-120 -44H120M-60 -126V-76M60 -126V-76',k,{w:10,c:k>.9?INK:INK})+P('M-114 -94H114V-48H-114Z',k,{f:RED,w:0})+X(0,52,a,k,{ax:1,s:100})+X(0,100,b,k,{s:34});
const pill=(k=1,tx='',o={})=>RR(-90,-38,180,76,38,k,{f:o.f||'#fff',w:9})+X(0,16,tx,k,{s:o.s||44});
const tablet=(k=1,tx='')=>C(0,0,56,k,{f:'#fff',w:9})+X(0,14,tx,k,{s:38});
// ---------- HAND, back view. finger i 0..3, params nodes ----------
function hand(o={}){const k=o.k??1;let h='';const F=[[-118,-60,-10,1],[-42,-96,-3,1.12],[36,-92,4,1.05],[108,-56,12,.84]],r=[];
 h+=TB([[-150,90],[-235,20],[-300,-60]],50,'#F0D9C0',k);
 h+=P('M-160 120C-176 20 -160 -60 -120 -80L120 -76C156 -50 156 60 130 150C110 230 100 260 100 330H-90C-90 270 -140 200 -160 120Z',k,{f:'#F0D9C0',w:9});
 F.forEach(([x,y,a,s],i)=>{const u=180-a,p=[x,y],q=fk(x,y,u,118*s),v=fk(q[0],q[1],u,84*s),z=fk(v[0],v[1],u,62*s);h+=TB([p,q,v,z],48,o.old?'#E9CDB0':'#F0D9C0',k);r.push([q,v,z]);
  if(k>.8)h+=G(q[0],q[1],1,P('M-16 -5q16 8 32 0',1,{w:5}),a)+G(v[0],v[1],1,P('M-14 -4q14 7 28 0',1,{w:5}),a)+G(z[0],z[1],1,P('M-12 0q0 -24 12 -24q12 0 12 24Z',1,{f:'#fff',w:4}),a);
  const pp=(o.pip||0)*(i<3?1:.8),dd=(o.dip||0);if(pp>0)h+=C(q[0],q[1],36*pp,1,{f:o.pc||RED,w:6,o:.9});if(dd>0)h+=C(v[0],v[1],31*dd,1,{f:o.dc||RED,w:6,o:.9});});
 if(k>.8)h+=P('M-104 -58q14 14 28 6M-30 -80q14 12 28 2M46 -78q14 12 28 0',1,{w:5});
 if(o.cmc)h+=C(-160,84,36*o.cmc,1,{f:RED,w:6,o:.9});o.out&&o.out(r);return h;}
// ---------- outline body, origin centre of chest, 760 tall ----------
function body(o={}){const k=o.k??1,c=o.c||'#fff';return TB([[-34,160],[-52,300],[-56,430]],56,c,k)+TB([[34,160],[52,300],[56,430]],56,c,k)+TB([[-84,-130],[-128,0],[-140,120]],36,c,k)+TB([[84,-130],[128,0],[140,120]],36,c,k)+P('M-100 -150C-60 -176 60 -176 100 -150C96 -40 70 40 78 170C40 196 -40 196 -78 170C-70 40 -96 -40 -100 -150Z',k,{f:c,w:9})+C(0,-240,62,k,{f:c,w:9});}
// organs
const heart=(k=1,o={})=>P('M0 -26C-14 -70 -78 -66 -78 -12C-78 34 -26 58 0 88C26 58 78 34 78 -12C78 -66 14 -70 0 -26Z',k,{f:o.f||'#fff',w:9})+P('M-10 -44C-12 -76 6 -92 26 -88M16 -46C26 -70 44 -74 58 -70',k,{w:9});
const liver=(k=1,o={})=>P('M-150 -30C-140 -84 -40 -90 40 -78C110 -68 160 -50 156 -26C140 6 60 10 20 34C-20 62 -60 96 -110 78C-150 60 -156 10 -150 -30Z',k,{f:o.f||'#fff',w:9})+P('M10 -80C0 -40 4 0 -6 44',k,{w:6});
const kidney=(k=1,o={})=>P('M-40 -70C10 -92 56 -50 52 4C48 60 4 88 -34 70C-60 54 -40 34 -20 16C-4 2 -8 -14 -24 -22C-60 -36 -66 -58 -40 -70Z',k,{f:o.f||'#fff',w:9});
const brain=(k=1,o={})=>P('M-100 20C-128 -10 -108 -56 -72 -58C-60 -96 -6 -100 14 -78C52 -98 100 -70 98 -34C124 -10 108 34 74 38C62 62 26 64 8 50C-20 70 -84 62 -100 20Z',k,{f:o.f||'#fff',w:9})+P('M-60 -20q24 -18 44 4M-10 -50q28 0 26 26M24 10q30 -22 50 -2M-50 26q22 -14 40 0',k,{w:6});
// stomach: origin centre, 420 x 420
const STP='M-30 -230V-150C-30 -110 -130 -120 -150 -10C-166 110 -70 180 40 160C130 142 160 80 200 78H240V20H190C130 20 120 70 60 66C20 62 30 0 50 -50C74 -110 40 -150 30 -160V-230';
const stomach=(k=1,o={})=>P(STP,k,{f:o.f||'#F6D9CF',w:o.w||12});
const syringe=(k=1,o={})=>P('M0 0V-90',k,{w:6})+P('M-10 -90H10V-104H-10Z',k,{f:INK,w:4})+P('M-32 -104H32V-300H-32Z',k,{f:'#fff',w:9})+(k>.7?P(`M-26 -110H26V${-110-150*(o.v??1)}H-26Z`,1,{f:o.f||FLU,w:0}):'')+P(`M-20 ${-116-150*(o.v??1)}H20M0 ${-116-150*(o.v??1)}V${-190-180*(o.v??1)}M-36 ${-190-180*(o.v??1)}H36`,k,{w:10})+P('M-32 -150h20M-32 -190h20M-32 -230h20',k,{w:5});
const tube=(k=1,tx='')=>P('M-60 -120H60L44 100H-44Z',k,{f:'#fff',w:9})+P('M-24 100H24V140H-24Z',k,{f:RED,w:9})+P('M-66 -140H66V-118H-66Z',k,{f:GR,w:8})+X(0,0,tx,k,{s:40});
const xray=(k,inner)=>RR(-230,-260,460,520,18,k,{f:'#2A2D33',w:10})+(k>.6?inner:'');
const scissors=(a=20,k=1)=>G(0,0,1,P('M0 0L104 0',k,{w:12,c:RED})+C(-52,20,24,k,{w:10,c:RED})+P('M0 0L-32 12',k,{w:10,c:RED}),-a)+G(0,0,1,P('M0 0L104 0',k,{w:12,c:RED})+C(-52,-20,24,k,{w:10,c:RED})+P('M0 0L-32 -12',k,{w:10,c:RED}),a);
// ---------- DRUG OBJECTS ----------
const oAce=(k=1,o={})=>G(0,0,1,RR(-130,-185,260,370,24,k,{f:'#fff',w:10})+P('M42 100L42 -104L-70 34H84',cl(k*1.6-.4),{c:RED,w:24})+X(-92,-124,'A',k,{ax:1,s:70})+X(92,164,'A',k,{ax:1,s:70}),o.r||0);
const oCello=(k=1,o={})=>P('M-14 -60C-80 -76 -92 -10 -52 14C-70 34 -112 60 -104 124C-94 194 94 194 104 124C112 60 70 34 52 14C92 -10 80 -76 14 -60Z',k,{f:'#E9B98A',w:10})+P('M-13 -56V-260H13V-56',k,{f:'#8A6A4C',w:8})+P('M-13 -260C-20 -300 26 -300 13 -262M-34 -250h20M14 -250h20M-34 -274h20M14 -274h20',k,{w:8})+P('M0 184V214',k,{w:10})+(k>.8?P('M-7 -250V130',1,{w:4,c:o.s1?RED:INK})+P('M7 -250V130',o.s2??1,{w:4,c:o.s1?RED:INK}):'')+P('M-26 130H26',k,{w:8})+X(0,92,'2',cl(k*2-1),{ax:1,s:96,c:RED});
const oHorse=(k=1)=>P('M-150 150C-160 60 -150 10 -110 -10H70C96 -40 100 -90 130 -140L146 -176L160 -138C200 -120 236 -84 232 -66C226 -44 196 -46 172 -62C160 -20 150 10 132 40L134 150H100L92 60H-70L-84 150Z',k,{f:'#fff',w:10})+P('M118 -132C84 -110 74 -60 50 -20M-150 20C-196 30 -196 90 -186 120',k,{w:14})+C(176,-98,6,k,{f:INK,w:0});
const shoe=(k=1,c=RED)=>P('M-40 -46C-70 0 -48 52 0 52C48 52 70 0 40 -46',k,{w:22,c})+(k>.8?[[-50,0],[-32,30],[32,30],[50,0]].map(([x,y])=>C(x,y,5,1,{f:'#fff',w:0})).join(''):'');
const oBus=(k=1,tx='200',o={})=>RR(-230,-120,460,210,26,k,{f:'#fff',w:10})+P('M-200 -70H80V0H-200ZM-130 -70V0M-60 -70V0M10 -70V0M110 -70H200V60H110Z',k,{f:'#DCEBF0',w:7})+RR(-120,-176,240,66,12,k,{f:YEL,w:8})+X(0,-126,tx,k,{ax:1,s:58})+X(-60,58,'i-BU-profen',k,{s:42})+[-140,130].map(x=>G(x,96,1,C(0,0,40,k,{f:INK,w:0})+C(0,0,16,k,{f:'#fff',w:0})+LN(-14,0,14,0,k,{w:5}),(o.roll||0))).join('');
const oPillow=(k=1,tx='250')=>P('M-150 -70C-80 -50 80 -50 150 -70C130 -20 130 30 150 80C80 60 -80 60 -150 80C-130 30 -130 -20 -150 -70Z',k,{f:'#fff',w:10})+X(0,26,tx,k,{ax:1,s:80})+X(130,-100,'z z',k,{s:44,c:RED});
const oMelon=(k=1,o={})=>{const w=o.whole||0;return P('M-150 0A150 150 0 0 0 150 0Z',k,{f:'#7FA37A',w:10})+P('M-122 4A122 122 0 0 0 122 4Z',k,{f:RED,w:0})+(k>.8?[[-70,34],[-20,62],[34,60],[76,30],[0,24]].map(([x,y])=>P(`M${x} ${y}q6 10 0 18q-6 -8 0 -18`,1,{f:INK,w:3})).join(''):'')+(w>0?G(0,(1-w)*-160,1,P('M-150 0A150 150 0 0 1 150 0Z',1,{f:'#7FA37A',w:10})+P('M-90 -20q10 -60 40 -90M0 -10V-140M90 -20q-10 -60 -40 -90',1,{w:6}),0,w):'');};
const oMatch=(k=1,t=0)=>LN(0,140,0,-40,k,{w:22})+LN(0,140,0,-40,k,{w:10,c:'#E9CFA0'})+C(0,-50,18,k,{f:RED,w:6})+(k>.7?G(0,-70,1+.06*Math.sin(t*12),P('M0 20C-40 -10 -30 -50 0 -100C30 -50 40 -10 0 20Z',1,{f:YEL,w:8}),Math.sin(t*9)*4):'');
const oDice=(k=1,n=4,r=0)=>G(0,0,1,RR(-110,-110,220,220,34,k,{f:'#fff',w:11})+(k>.6?(n===2?[[-46,-46],[46,46]]:[[-46,-46],[46,46],[-46,46],[46,-46]]).map(([x,y])=>C(x,y,20,1,{f:RED,w:0})).join(''):''),r);
const oCap=(k=1)=>P('M-150 40C-150 -70 -80 -120 10 -116C100 -112 150 -50 146 40C60 10 -60 10 -150 40Z',k,{f:RED,w:10})+P('M130 20C190 14 236 40 244 66C196 70 160 60 120 34',k,{f:RED,w:10})+P('M0 -116C-10 -160 30 -170 40 -190',k,{w:16,c:'#4F7A4A'})+P('M-90 -10C-80 -50 -50 -76 -20 -82',k,{w:7,c:'#fff'});
const oTram=(k=1,t=0,o={})=>G(o.sh?Math.sin(t*55)*9*o.sh:0,o.sh?Math.cos(t*48)*6*o.sh:0,1,RR(-250,-130,500,220,36,k,{f:'#fff',w:10})+P('M-250 20H250V54H-250Z',k,{f:RED,w:7})+P('M-214 -92H-110V-6H-214ZM-84 -92H20V-6H-84ZM46 -92H150V-6H46ZM172 -92H214V-6H172Z',k,{f:'#DCEBF0',w:7})+P('M-40 -130L0 -190L40 -130M-60 -196H60',k,{w:9})+RR(-60,-128,120,0.1,1,0)+[-150,-90,90,150].map(x=>C(x,98,26,k,{f:INK,w:0})).join(''),o.sh?Math.sin(t*40)*2.2*o.sh:0)+P('M-330 128H330',k,{w:8});
const oRing=(k=1)=>C(0,0,74,k,{w:34})+C(0,0,74,k,{w:16,c:GR})+[0,1,2].map(i=>G(112+i*62,30+i*22,1,P('M-30 0a30 20 0 1 1 60 0a30 20 0 1 1 -60 0',cl(k*2-.4-i*.2),{w:13}),20)).join('');
const oLock=(k=1,o={})=>P(`M-66 -40V${-110-(o.open||0)*30}a66 66 0 0 1 132 0V${o.open?-90:-40}`,k,{w:26})+RR(-116,-44,232,190,22,k,{f:YEL,w:10})+[-50,50].map((x,i)=>C(x,30,19,k,{f:o.h?.[i]?RED:INK,w:0})+P(`M${x-9} 34L${x-15} 88H${x+15}L${x+9} 34Z`,k,{f:o.h?.[i]?RED:INK,w:0})).join('');
const oHoop=(k=1,rx=200)=>P(`M${-rx} 0a${rx} 52 0 1 0 ${rx*2} 0a${rx} 52 0 1 0 ${-rx*2} 0`,k,{w:28})+P(`M${-rx} 0a${rx} 52 0 1 0 ${rx*2} 0a${rx} 52 0 1 0 ${-rx*2} 0`,k,{w:14,c:YEL});
const oTripod=(k=1)=>P('M0 -60L-130 170M0 -60L0 190M0 -60L130 170',k,{w:18})+P('M-70 -170H70V-60H-70Z',k,{f:'#fff',w:10})+C(0,-116,30,k,{f:RED,w:8});
const oTape=(k=1,l=200,tx='')=>LN(60,40,60+l,40,k,{w:46})+LN(60,40,60+l,40,k,{w:32,c:YEL})+Array.from({length:Math.max(0,Math.floor(l/28))},(_,i)=>LN(80+i*28,28,80+i*28,44,k,{w:4})).join('')+RR(-90,-80,160,160,30,k,{f:RED,w:10})+C(-10,0,40,k,{f:'#fff',w:8})+X(-10,14,tx,k,{s:36});
const oLid=(k=1)=>P('M-124 34C-120 -50 120 -50 124 34Z',k,{f:'#fff',w:10})+P('M-144 36H144',k,{w:12})+P('M-20 -34v-18q20 -14 40 0v18',k,{f:RED,w:9});
const oBowl=(k=1,t=0)=>P('M-90 -10H90C86 50 50 76 0 76C-50 76 -86 50 -90 -10Z',k,{f:'#fff',w:9})+P('M-78 -10H78',k,{w:12,c:'#E9B98A'})+(k>.8?[-34,0,34].map((x,i)=>P(`M${x} -34q${10*Math.sin(t*3+i)} -14 0 -28q${-10*Math.sin(t*3+i)} -14 0 -28`,1,{w:5})).join(''):'');
const oPump=(k=1,on=1,t=0)=>P('M-60 90H60M-34 90V-20H34V90',k,{f:'#fff',w:10})+P('M34 10H86V50',k,{w:16})+G(0,-20,1,P('M0 0L-100 -40M0 0V-24',k,{w:14}),on?Math.sin(t*6)*14:0)+(k>.7&&on?G(86,70+((t*90)%50),1,drop(12,{f:RED,w:4})):'');
const oH=(k=1)=>P('M-60 -80H-20V-20H20V-80H60V80H20V20H-20V80H-60Z',k,{f:RED,w:9});
const cake=(k=1,tx='75',t=0)=>P('M-170 120V10C-120 -20 120 -20 170 10V120Z',k,{f:'#fff',w:10})+P('M-170 20C-140 60 -110 20 -85 50C-60 80 -30 20 0 50C30 80 60 20 85 50C110 70 140 20 170 20V6C120 -20 -120 -20 -170 6Z',k,{f:PINK,w:8})+X(0,-34,tx,k,{ax:1,s:170,c:RED})+P('M-200 124H200',k,{w:14});
const scale=(k=1,a=0)=>P('M0 -200V190M-90 190H90',k,{w:14})+C(0,-200,16,k,{f:INK,w:0})+G(0,-200,1,LN(-240,0,240,0,k,{w:14}),a);
const pan=(x,k=1)=>P(`M${x} 0L${x-80} 130H${x+80}Z`,k,{w:7})+P(`M${x-96} 130H${x+96}C${x+80} 180 ${x-80} 180 ${x-96} 130Z`,k,{f:'#fff',w:9});
const cane=(k=1)=>P('M0 260V-170C0 -240 -90 -240 -90 -170',k,{w:24})+P('M0 260V-170C0 -240 -90 -240 -90 -170',k,{w:8,c:'#C99B6B'});
const sun=(k=1,t=0)=>C(0,0,60,k,{f:YEL,w:9})+(k>.6?Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+t*.3;return LN(Math.cos(a)*82,Math.sin(a)*82,Math.cos(a)*108,Math.sin(a)*108,1,{w:9});}).join(''):'');
// ---------- growing disease map (topics 2,3). n = how many stations are already there, k = progress of the newest ----------
const M1=[['damage',k=>P('M-34 -40L-8 -10L-26 8L8 44',k,{w:12,c:RED})],['repair tries',k=>G(0,0,.62,chondro({k,run:0,mood:'happy',still:1}))],['balance lost',k=>G(0,4,.2,scale(k,16)+G(-230,-266,1,pan(0,k))+G(230,-134,1,pan(0,k)))],['cartilage loss',k=>G(0,0,.78,P('M-64 -14H64V-56H-64Z',k,{f:BONE,w:8})+P('M-64 14H64V56H-64Z',k,{f:BONE,w:8})+P('M-50 0H-20M26 0H50',k,{w:8,c:RED}))],
 ['bone reacts',k=>G(-10,0,.62,scissors(20,k))],['spurs',k=>G(0,0,.21,knee({k,cart:.05,spur:1.5*k,spurRed:1,fluid:0,nomen:1,ks:0,kp:0}))],['inflammation',k=>G(0,0,.21,knee({k,cart:.1,red:1,bulge:.9*k,nomen:1}))],['pain',k=>P('M8 -58L-30 8H4L-10 58L34 -12H2Z',k,{f:RED,w:7})]];
const map1=(n,k=1,y=640)=>M1.slice(0,n).map(([l,f],i)=>{const m=n>4,w=m?222:400,x=m?183+i*w:360+i*w,q=i===n-1?k:1,o=i===n-1?1:.55;return (i?AR(x-w+82,y,x-84,y,q,{w:8,h:20}):'')+C(x,y,78,q,{f:'#fff',w:8})+(q>.4?G(x,y,1,f(ease((q-.4)/.6)),0,o):'')+X(x,y+130,l,q,{s:m?32:42,c:i===n-1?RED:INK});}).join('');
// cartilage floor in close-up: thickness th, cracks, swell
const floor=(o={})=>{const th=o.th??230,y=o.y??900,wav=o.wav||0;let d=`M120 ${y-th}`;for(let i=0;i<=14;i++)d+=`L${120+i*120} ${f1(y-th+(o.holes?.[i]||0)+Math.sin(i*1.7)*wav)}`;
 return P(`M120 ${y}H1800V1060H120Z`,o.kb??1,{f:BONE,w:10})+P(d+`L1800 ${y}L120 ${y}Z`,o.k??1,{f:'#fff',w:10})+(o.mat?Array.from({length:Math.floor(o.mat*46)},(_,i)=>{const x=160+rnd(i)*1580,yy=y-20-rnd(i+99)*(th-60);return P(`M${f1(x)} ${f1(yy)}q22 -16 44 0t44 0`,1,{w:5,c:GR});}).join(''):'');};
const K3=(c,o={})=>knee({cart:.18,nomen:1,t:c.t,...o});
const road=(k,y=900)=>P(`M100 ${y}C500 ${y-60} 900 ${y+50} 1300 ${y-10}S1700 ${y-40} 1840 ${y-10}`,k,{w:120,c:'#DAD3C4'})+P(`M100 ${y}C500 ${y-60} 900 ${y+50} 1300 ${y-10}S1700 ${y-40} 1840 ${y-10}`,k>.95?1:0,{w:8,c:'#fff',da:'40 44'});
// colour mix
const hx=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),cl(k))).toString(16).padStart(2,'0')).join('');
// ---------- treatment map (topics 7, 9, 12) ----------
const bx2=(x,y,l,k,o={})=>k<=0?'':RR(x-106,y-62,212,124,14,k,{f:o.hot?YEL:'#fff',w:8,c:o.hot?RED:INK})+(o.ic?G(x,y-14,1,o.ic):'')+X(x,o.ic?y+50:o.kn?y+2:y+12,l,k,{s:o.ic?26:32})+(o.kn&&!o.ic?X(x,y+38,'knee only',k,{s:27,c:RED}):'');
const icF=k=>[G(0,-4,.28,oDice(k,4)),G(-8,14,.2,oTripod(k)),G(0,0,.24,oTram(k)),G(0,0,.6,tablet(k))],icS=k=>[G(-26,-8,.38,oRing(k)),G(-24,0,.6,scissors(22,k)),G(0,-6,.32,oLock(k)),G(0,0,.32,oHoop(k))];
const pth=(d,k,c='#DAD3C4')=>P(d,k,{w:46,c});
const qm=(x,y,t,k)=>k<=0?'':P(`M${x} ${y-78}L${x+78} ${y}L${x} ${y+78}L${x-78} ${y}Z`,k,{f:YEL,w:9})+X(x,y+26,t,k,{ax:1,s:74});
function map2(o){let h=pth('M60 690H470',o.a??1)+pth('M560 640C620 480 640 440 790 440H1010C1180 440 1180 640 1270 670',o.up||0)+pth('M560 740C590 900 600 900 690 905H1170C1240 900 1250 800 1280 750',o.dn||0)+pth('M1380 640C1430 480 1460 440 1620 440',o.yes||0)+pth('M1380 740C1400 860 1410 905 1440 905',o.no||0);
 h+=qm(530,690,'1',o.q1||0)+qm(1325,690,'2',o.q2||0)+(o.ace?G(900,440,.52,oAce(o.ace)):'')+(o.yes>.6?G(1700,440,1,RR(-130,-60,260,120,16,cl(o.yes*2-1),{f:'#fff',w:8})+X(0,14,'continue',cl(o.yes*2-1),{s:44})):'');
 const A=icF(1),B=icS(1);h+=['topical NSAID','steroid injection','tramadol','oral NSAID'].map((l,i)=>bx2(820+(i%2)*228,846+(i>1)*136,i===1&&!o.op?'injection':l,o.f?.[i]||0,{kn:i===0,ic:o.op?A[i]:0,hot:o.hf===i})).join('')+['opioids','surgery','duloxetine','hyaluronate'].map((l,i)=>bx2(1552+(i%2)*228,846+(i>1)*136,l,o.s?.[i]||0,{kn:i>1,ic:o.op?B[i]:0,hot:o.hs===i})).join('');return h;}
const bottle=(k=1)=>P('M-24 -130H24V-60C24 -30 50 -30 50 10V120H-50V10C-50 -30 -24 -30 -24 -60Z',k,{f:'#7FA37A',w:9})+P('M-34 30H34V84H-34Z',k,{f:'#fff',w:6});
const glass=(k=1)=>P('M-50 -90H50C50 -10 30 10 0 14C-30 10 -50 -10 -50 -90Z',k,{f:RED,w:9})+P('M0 14V90M-40 90H40',k,{w:9});
const shield=(k=1,t='',o={})=>P('M-100 -110C-50 -100 -20 -110 0 -130C20 -110 50 -100 100 -110C104 0 80 80 0 130C-80 80 -104 0 -100 -110Z',k,{f:o.f||'#fff',w:11})+X(0,30,t,k,{ax:1,s:110,c:RED});
const hipj=(k=1)=>P('M-40 -190C60 -230 200 -160 210 -40C200 40 150 60 120 40C150 -30 110 -120 20 -120C-60 -120 -110 -60 -100 10C-130 20 -170 -20 -170 -70C-160 -140 -110 -176 -40 -190Z',k,{f:BONE,w:10})+P('M-60 50L-130 110C-170 130 -150 180 -110 180L-60 330H30L10 140L50 66Z',k,{f:BONE,w:10})+C(10,-20,96,k,{f:BONE,w:10});
const gel=(k=1,tx='gel')=>P('M-60 -120H60L46 90H-46Z',k,{f:'#fff',w:10})+R(-26,90,52,44,k,{f:RED,w:9})+P('M-70 -140H70V-116H-70Z',k,{f:GR,w:8})+X(0,0,tx,k,{s:48});
// list of words that appear with the voice: [spoken word, label, nth]
const ROWS=(c,l,x=1040,y=430,st=120,s=60)=>l.map(([w,t,n],i)=>X(x,y+i*st,t,c.k(w,.4,n||1),{s,a:'start'})).join('');
