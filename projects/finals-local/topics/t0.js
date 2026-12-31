tag('start','eight-.1','Local anesthetics');tag('eight','i1','Basics (not in the slides)');tag('i1','end+1','Basics');
// ---- hook
const drill=(x,y,k,r=0)=>G(x,y,L('M0 0V-60M-16 -60H16V-110H-16ZM-34 -110H34V-330H-34Z',k*1.4)+L('M-34 -180H34',k*2-1,'',6),1,r);
shot('start','myst',t=>{const j=t>2.2?Math.sin(t*60)*4:0,k=p(t,T.start,1.4);let h=ob('tooth',800,800,k,1.45)+G(800+j,655,drill(0,0,p(t,T.start+1.2,1),12),.85)+syringe(975,740,-22,p(t,T.start+.5,.7),pi(t,T.start+1,1));
 h+=person1(1530,640,p(t,T.start+1.4,.9),1.9)+TX(1530,900,'awake',p(t,T.start+2),'',56);
 if(t>T.none-.1)h+=TX(560,1010,'no pain!',p(t,T.none),'fr',72);
 if(t>T.none+1)h+=O(1,arrow(1000,900,1360,760,p(t,T.none+1.4,.6),'red',9)+cross(1180,830,34,p(t,T.none+2,.4)));return h});
fx('pen','start',1.2);fx('pop','none');fx('snap','none+2');
shot('myst','eight',t=>{let h='';const f=t>T.fast?p(t,T.fast,.7):0,s=t>T.slow?pi(t,T.slow,5):0;
 h+=L('M1560 400V980',p(t,T.myst+1.6,.6),'',9)+TX(1690,700,'pain',p(t,T.myst+2),'',50)+TX(1690,760,'gone',p(t,T.myst+2),'',50);
 h+=plan(460+f*650,520,p(t,T.myst+.4,1),{s:.75})+plan(460+s*200,860,p(t,T.myst+1,1),{s:.75});
 h+=TX(460+f*650,650,'fast',p(t,T.fast),'fr',56)+TX(460+s*200,990,'slow',p(t,T.slow),'fr',56);
 if(t>T.num)h+=G(1640,470,TX(0,0,'?',1,'fr ax',210),back((t-T.num)/.4));return h});
fx('pen','myst+.4',1.4);fx('swish','fast',.6);fx('pop','num');
const EI=['fat and water','charge','weak base','pH and pKa','ester or amide','hydrolysis','seats on a ring','tails'];
const eightG=(t,a,d,done)=>EI.map((x,i)=>{const X=300+(i%4)*440,Y=520+Math.floor(i/4)*300,k=p(t,a+i*d,.4);return circ(X,Y,74,k)+TX(X,Y+32,i+1,k*2-1,'ax',96)+TX(X,Y+130,x,k*2-1,'',42)+(done!=null?tick(X+70,Y-60,p(t,done+i*.12,.3)):'')}).join('');
shot('eight','i1',t=>eightG(t,T.eight+.7,.2));for(let i=0;i<8;i++)fx('blip',T.eight+.7+i*.2);
// ---- 1 fat and water
const M1=(y,k)=>mem(20,1910,y,170,k);
shot('i1','memb',t=>{let h=beaker(960,700,p(t,T.i1+.2,1),1.6,.6);const k=p(t,T.oil,.8);if(k>0){for(let i=0;i<9;i++){const e=pi(t,T.oil+.3+i*.12,1);const x=830+(i*67)%270,y0=880,y=lerp(500,i%2?900:860,Math.min(1,(t-T.oil)*1.2-i*.06)),z=pi(t,T.oil+1.3+i*.1,.8);if(t>T.oil+i*.06)h+=circ(x,lerp(cl(y,400,900),640,z),30,1,'red','#F4F0E8',7)}h+=TX(1330,650,'oil floats',p(t,T.oil+2),'fr',56)+TX(1330,860,'water',p(t,T.oil+.2),'',56)}return h});
fx('pen','i1+.2',1);fx('swish','oil',.7);fx('pop','oil+1.8');
shot('memb','i2',t=>{let h=M1(560,p(t,T.memb,1.4))+TX(960,1000,'the membrane = fat',O?Math.min(p(t,T.memb+1),(T.lipo-t)*3):0,'',56);
 if(t>T.lipo-.3){const y=kf(t,[[T.lipo-.3,430],[T.lipo+.6,480],[T.lipo+2,900]]);h+=G(620,y[0],zz(-105,20,3,1,'',80)+zz(-105,20,3,1,'red',80),1)+TX(620,1020,'loves fat',p(t,T.lipo+1.2),'fr',56)}
 if(t>T.hydro){const b=t-T.bounce,y=b<0?lerp(330,480,pi(t,T.bounce-.5,.5)):480-Math.abs(Math.sin(Math.min(b*2.4,Math.PI*1.5)))*130;h+=drop(1300,y,46)+TX(1300,1020,'loves water',p(t,T.hydro+.8),'fr',56)}return h});
fx('pen','memb',1.2);fx('swish','lipo+.7',1);fx('boing','bounce');fx('boing','bounce+1.2');
// ---- 2 charge
shot('i2','i3',t=>{let h=M1(620,p(t,T.i2+.1,1));const y1=kf(t,[[T.i2+.3,300],[T.i2+.9,480],[T.push,500],[T.push+.5,570],[T.push+.9,440]]),pl=back((t-T.charge-.5)/.35);
 h+=dg(620,y1[0]+wob(t,1,5)[1],cl(pl,0,1.2),{s:1.8,o:p(t,T.i2+.3,.4)});if(t>T.ion)h+=TX(620,985,'ionized',p(t,T.ion),'fr',56);
 if(t>T.neu-.4){const y=t>T.through?lerp(440,920,pi(t,T.through,1.2)):440+wob(t,2,5)[1];h+=dg(1300,y,0,{s:1.8,o:p(t,T.neu-.4,.4)})+TX(1530,985,'nonionized',p(t,T.neu),'',56)}
 if(t>T.out)h+=cross(620,650,70,p(t,T.out,.4));return h});
fx('pop','charge+.5');fx('thud','push+.5');fx('swish','through',1);fx('snap','out');
// ---- 3 weak base : N with a chair
const chair=(x,y,k,s=1)=>G(x,y,L('M-60 -150V130M-60 10H70V130M-60 -150H-30V10',k*1.3),s);
shot('i3','i4',t=>{let h=chair(960,730,p(t,T.seat-.2,.8),1.5);const k=p(t,T.i3+1,.8);
 h+=hexa(420,760,90,k)+L('M505 760H700',k)+TX(770,800,'N',p(t,T.nit-.2),'fr',130)+(t>T.nit?circ(770,760,90,p(t,T.nit,.6),'red'):'');
 h+=O(cl((T.sit-t)*3),TX(1290,700,'empty seat',p(t,T.seat+.2),'',56));
 const lv=T.leave+.6,P=kf(t,[[T.prot-.1,1500,420],[T.prot+.5,1330,470],[T.sit-.1,1330,470],[T.sit+.45,1000,680],[lv,1000,680],[lv+.6,1300,520],[lv+1.4,1500,400]]);
 if(t>T.prot-.1)h+=hp(P[0],P[1]+(t>T.prot+.5&&t<T.sit?wob(t,1,8)[1]:0),1,2);
 const sat=t>T.sit+.4&&t<lv;h+=TX(1500,900,sat?'BH<tspan dy="-.4em" font-size=".7em">+</tspan>':'B',p(t,T.bb),sat?'fr ax':'ax',200);return h});
fx('pen','seat-.2',.8);fx('pop','prot');fx('thud','sit+.45');fx('swish','leave+.6',.7);
// ---- 4 pH and pKa : 100 molecules let go one by one
const HM=[...Array(100)].map((_,i)=>[330+(i%20)*66,480+Math.floor(i/20)*76]);const HO=HM.map((_,i)=>((i*37)%100+.5)/100);
shot('i4','hund-.1',t=>{const hi=pi(t,T.high,.9);let h=beaker(700,720,p(t,T.ph-.1,.8),1.5,.75);for(let i=0;i<24;i++){const x=520+(i*83)%360,y=600+(i*131)%340,[a,b]=wob(t,i,9);const o=i>=4?1-hi:1;if(t>T.low)h+=hp(x+a,y+b,cl((t-T.low)*4-i*.12)*o)}
 h+=TX(1330,620,t>T.high?'high pH':'low pH',p(t,T.low),'',76)+TX(1330,720,t>T.high?'few H<tspan dy="-.4em" font-size=".7em">+</tspan>':'many H<tspan dy="-.4em" font-size=".7em">+</tspan>',p(t,T.low+.3),'fr',76);
 if(t>T.pka)h+=dg(1330,900,0,{s:1.9,o:p(t,T.pka,.4)})+TX(1500,920,'the drug',p(t,T.pka+.3),'',56,'start');return h});
fx('pen','ph-.1',.8);for(let i=0;i<5;i++)fx('blip','low+'+(.1+i*.15).toFixed(2));fx('pop','pka');
shot('hund-.1','i5',t=>{const end=T.stop+.1;let f=t<T.acid?.5:lerp(.97,.5,cl((t-T.raise)/(end-T.raise)));const show=t>T.acid;let h='';
 HM.forEach(([x,y],i)=>{const k=cl((t-T.hund)*30-i*.35);if(k<=0)return;const c=show&&HO[i]<f&&t>T.acid+i*.006;h+=dg(x,y,c?1:0,{s:.82})});
 const u=lerp(520,960,cl((t-T.raise)/(end-T.raise)));h+=L('M360 940H1560',p(t,T.acid,.6))+TX(250,955,'pH',p(t,T.acid),'',56)+TX(390,1020,'low',p(t,T.acid),'',42)+TX(1530,1020,'high',p(t,T.acid),'',42);
 if(t>T.acid)h+=G(t<T.raise?520:u,940,L('M0 -8L-24 -48H24Z',1,'red')+(t>T.stop?TX(0,80,'pKa',p(t,T.half+.3),'fr ax',90):''));
 if(t>T.half)h+=TX(1720,600,'50',p(t,T.half),'fr ax',120)+TX(1720,650,'with H<tspan dy="-.4em" font-size=".7em">+</tspan>',p(t,T.half),'',38)+TX(1720,790,'50',p(t,T.half+.3),'ax',120)+TX(1720,840,'without',p(t,T.half+.3),'',38);
 if(t>T.strong)h+=O(p(t,T.strong+.4),arrow(1000,900,1380,900,p(t,T.strong+.4,.8),'red',12,34)+TX(1330,870,'holds H<tspan dy="-.4em" font-size=".7em">+</tspan> strongly',p(t,T.strong+.8),'fr',44));return h});
fx('swish','hund',1);fx('fall','raise',1.6);fx('hit','stop');fx('pop','half');
// ---- 5 ester or amide
const link5=(x,y,X,k,o={})=>{const r=o.nb?'red':'';return G(x,y,TX(-330,20,'R',k*4,'',96)+L('M-285 0L-150 0',k*4-.6)+TX(-100,34,'C',k*4-1,o.cr?'fr':'',96)+L('M-118 -60V-160M-86 -60V-160',k*4-1.4,o.cr?'red':'')+TX(-100,-190,'O',k*4-1.8,o.cr?'fr':'',96)+L('M-50 0H70',k*4-2.2)+TX(X.length>1?160:120,34,X,k*4-2.6,o.nb?'fr':'',96)+L(`M${X.length>1?235:175} 0H330`,k*4-3)+(o.far?'':TX(370,30,'R',k*4-3.2,'',96)),o.s||1)};
shot('i5','i6',t=>{const e=t>T.est-.1,a=t>T.amd-.1,cr=t>T.carb&&t<T.look;let h='';
 h+=link5(560,640,'O',p(t,T.i5+.4,1.6),{cr,nb:e&&t<T.notseat})+link5(1400,640,'NH',p(t,T.i5+1,1.6),{cr,nb:a&&t<T.notseat,far:t>T.far-1.2});
 if(t>T.look&&t<T.est)for(const x of[680,1550])h+=circ(x,640,88,p(t,T.look,.5),'red');
 h+=TX(580,860,'ester',p(t,T.est),'ax',110)+TX(1420,860,'amide',p(t,T.amd),'ax',110);
 if(t>T.notseat)h+=cross(1560,640,80,p(t,T.notseat+.2,.5));
 if(t>T.far-1.2)h+=O(p(t,T.far-1.2,.5),TX(1795,672,'N',1,t>T.far?'fr':'',96)+circ(1790,640,72,p(t,T.far,.5),'red')+TX(1770,480,'the seat',p(t,T.far+.3),'fr',50));return h});
fx('pen','i5+.4',1.6);fx('pop','carb');fx('thud','est');fx('thud','amd');fx('snap','notseat+.3');fx('pop','far');
// ---- 6 hydrolysis
shot('i6','i7',t=>{const c=T.cut+.55,br=t>c?back((t-c)/.4):0,ez2=T.easy;let h='';const yy=t>ez2?500:640;
 const half=(X,y,g,k)=>G(-g*70,0,TX(700,y+34,'C',k,'',110)+L(`M680 ${y-60}V${y-150}M715 ${y-60}V${y-150}`,k)+TX(700,y-180,'O',k,'',110)+L(`M520 ${y}H640`,k),1)+G(g*70,0,TX(X.length>1?1050:1000,y+34,X,k,'',110)+L(`M${X.length>1?1140:1060} ${y}H1290`,k),1)+(g<.05?L(`M755 ${y}H930`,k,'red'):'');
 const k=p(t,T.i6+.2,1);if(t<ez2)h+=G(0,0,half('O',yy,br,k));else{const b1=back((t-ez2-.9)/.4)*(t>ez2+.9?1:0);h+=G(0,0,half('O',480,b1,1))+TX(330,500,'ester',1,'ax',80)+G(0,0,half('NH',880,0,p(t,ez2+.1,.6)))+TX(330,900,'amide',p(t,ez2),'ax',80);const d=(t,a,y,ok)=>{const q=(t-a)/.6;return q<0?'':q<1?drop(1500-650*q*q,y-160*(1-q),40):ok?'':drop(850+380*(q-1),y-260*Math.sin(Math.min(q-1,1)*Math.PI/2),40,cl(2.2-q))};h+=d(t,ez2+.3,470,true)+d(t,ez2+1.5,870,false)+d(t,ez2+2.3,870,false);if(t>ez2+1.2)h+=TX(1560,500,'cut fast',p(t,ez2+1.2),'fr',56);if(t>ez2+2.6)h+=TX(1560,900,'holds longer',p(t,ez2+2.4),'',56)}
 if(t<ez2){const q=cl((t-T.cut)/.55);if(t>T.hyd&&q<1)h+=drop(lerp(1450,850,q*q),lerp(330,600,q*q),50);if(t>c)h+=scis(850,yy,1,24*Math.max(0,1-(t-c)*4),1.2,-90)}return h});
fx('pen','i6+.2',.9);fx('pop','hyd');fx('crack','cut+.55');fx('crack','easy+.9');fx('boing','easy+2.1');fx('boing','easy+2.9');
// ---- 7 seats on a ring
const R7=(i,r=190)=>{const a=(-90+i*60)*Math.PI/180;return[Math.cos(a)*r,Math.sin(a)*r]};
shot('i7','give-.1',t=>{const cx=960,cy=700;let h=hexa(cx,cy,190,p(t,T.i7+.5,1.2));const [a,b]=R7(0);h+=L(`M${cx} ${cy-190}V${cy-270}`,p(t,T.i7+1.4,.3))+TX(cx,cy-285,'X',p(t,T.i7+1.5),'',84);
 const s=(i,c,l,x,an)=>{const[u,v]=R7(i),[u2,v2]=R7(i,275);return t>c?L(`M${n1(cx+u)} ${n1(cy+v)}L${n1(cx+u2)} ${n1(cy+v2)}`,p(t,c,.3),'red')+circ(cx+R7(i,315)[0],cy+R7(i,315)[1],34,p(t,c,.4),'red','#F4F0E8')+TX(cx+x,cy+v2+(i===3?88:16),l,p(t,c+.1),'fr',62,an):''};
 return h+s(1,T.ortho,'ortho',340,'start')+s(5,T.ortho+.2,'ortho',-340,'end')+s(2,T.meta,'meta',340,'start')+s(4,T.meta+.2,'meta',-340,'end')+s(3,T.para,'para',150,'start')});
fx('pen','i7+.5',1.1);fx('pop','ortho');fx('pop','meta');fx('pop','para');
shot('give-.1','i8',t=>{let h=hexa(520,680,150,1)+L('M650 680H760',1)+TX(790,712,'NH<tspan font-size=".7em" dy=".2em">2</tspan>',p(t,T.give),'',90,'start')+flow(t,780,610,560,610,p(t,T.give+.4));h+=TX(560,960,'electrons in',p(t,T.give+.6),'fr',56);
 if(t>T.take-.2)h+=hexa(1280,680,150,p(t,T.take-.2,.6))+L('M1410 680H1520',p(t,T.take,.4))+TX(1550,712,t>T.take+4?'NO<tspan font-size=".7em" dy=".2em">2</tspan>':'Cl',p(t,T.take+.2),'',90,'start')+flow(t,1320,610,1540,610,p(t,T.take+.4))+TX(1340,960,'electrons out',p(t,T.take+.6),'fr',56);return h});
fx('swish','give',.8);fx('swish','take',.8);
// ---- 8 tails
shot('i8','tools',t=>{let h='';[['c1','methyl'],['c2','ethyl'],['c3','propyl'],['c4','butyl']].forEach(([c,n],i)=>{const y=420+i*160;const k=p(t,T[c]-.1,.6),k0=p(t,T.i8+.1+i*.15,.5);h+=circ(560,y,46,k0)+TX(560,y+18,'N',k0,'',54)+zz(606,y,i+1,k,'red',105)+TX(1130,y+18,i+1,k,'ax',90)+TX(1220,y+18,n,k,'',64,'start')});
 if(t>T.longer)h+=arrow(1650,480,1650,920,p(t,T.longer,.8),'red',14,40)+TX(1650,1000,'loves fat more',p(t,T.longer+.4),'fr',48);return h});
for(const c of['c1','c2','c3','c4'])fx('pop',c);fx('swish','longer',.7);
shot('tools','end+1',t=>eightG(9e9,0,0,T.tools+.1));for(let i=0;i<8;i++)fx('tick',T.tools+.2+i*.12);
