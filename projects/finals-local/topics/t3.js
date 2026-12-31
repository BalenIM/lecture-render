tag('start','lip-.1','3. SAR: change the ring');
const CH=fit('chloroprocaine',960,600,1300,480,150),clxy=at(CH,'chloroprocaine','cl');
const dropCl=(t,a)=>{const q=pi(t,a,.6);return q<=0||q>=1?'':TX(clxy[0],lerp(200,clxy[1]+24,q*q),'Cl',1,'fr',70)};
shot('start','sar-.1',t=>{const c=T.start+1.4,on=t>c+.55;let h=mol('chloroprocaine',{...CH,k:p(t,0,1.6),vis:{cl:on?1:0},red:['cl','r1-cl']})+dropCl(t,c);
 h+=tbar(t,T.start+.6,560,960,900,'life','',.8);if(t>T.dead)h+=`<rect x="700" y="920" width="800" height="80" fill="#F4F0E8" opacity="${p(t,T.dead,.4)}"/>`+L('M700 938v44',p(t,T.dead,.3),'red')+TX(760,978,'shorter!',p(t,T.dead+.3),'fr',56,'start');return h});
fx('pen','start',1.3);fx('thud','start+2');fx('fall','dead',.6);
shot('sar-.1','lip-.1',t=>{const ph=t>T.piece;const i=Math.floor((t-T.sar)/.7)%3;return plan(960,620,p(t,T.sar-.1,1),{s:1.8,r:ph||i===0?'red':'',l:!ph&&i===1?'red':'',a:!ph&&i===2?'red':''})+(ph?TX(385,900,'the ring',p(t,T.piece),'fr ax',100):'')});
fx('pen','sar',.9);fx('pop','piece+.5');
// ---- ring loves fat, channel pocket is oily
const oily=(x,y,o=1,s=1)=>G(x,y,hexa(0,0,40,1,'red')+L('M40 0H92',1),s,0,o);
shot('lip-.1','best',t=>{let h=wall(1,1,{lab:1});const c=t>T.site-.2;
 if(!c){const y=kf(t,[[T.lip,380],[T.pen,430],[T.pen+1.6,880]]);h+=oily(1340,y[0],p(t,T.lip,.4),1.2)+TX(1560,400,'loves fat',p(t,T.lip+.6),'fr',50)}
 else{const f=p(t,T.site,.6);h+=G(CX+54,610,L('M0 -60q40 60 0 120',f,'red',12)+[0,1,2].map(i=>circ(28,-40+i*40,9,f,'red','#D8281C')).join(''))+TX(1330,900,'hydrophobic pocket',p(t,T.site+.4),'fr',50)+arrow(1230,860,CX+100,670,p(t,T.site+.5,.6),'red',9);const q=pi(t,T.tight-.3,.8),j=t>T.tight+.6?0:Math.sin(t*9)*10;h+=oily(lerp(1000,CX-12,q)+j*(1-q),lerp(960,612,q),1,1.05);h+=tight(t)}return h});
const tight=t=>t>T.tight+.5?bond(CX-10,612,cl((t-T.tight-.5)/.4))+up(430,900,p(t,T.pot),'potency'):'';
fx('swish','pen',1);fx('pop','site');fx('thud','tight+.45');fx('rise','pot');
shot('best','put',t=>{let h=mem(20,1910,560,170,1);const D=(x,lab,c,y,n)=>TX(x,1000,lab,p(t,c),'fr',48)+G(x,y,hexa(0,0,34+n*14,1,'red')+L(`M${34+n*14} 0h46`,1),1,0,p(t,T.best+.4,.4));
 const y1=t<T.little?400:400+Math.sin(Math.min(1,(t-T.little)/1.2)*Math.PI)*90,y2=t<T.much?400:lerp(400,646,pi(t,T.much,.7)),y3=t<T.mod?400:lerp(400,880,pi(t,T.mod,1.2));
 h+=D(400,'cannot enter','little',y1,0)+D(960,'moderate: the best','mod',y3,1)+D(1520,'stays stuck','much',y2,2.4);if(t>T.mod+1)h+=tick(1130,880,p(t,T.mod+1.1));return h});
fx('boing','little+.6');fx('thud','much+.6');fx('swish','mod',1);fx('pop','mod+1.1');
// ---- para donor
const PP=fit('procaine',1060,560,1250,430,140),PN=at(PP,'procaine','n1');
shot('put','ewg',t=>{const w=t>T.with;let h=mol('procaine',{...PP,k:p(t,T.put,1.2),vis:{n1:p(t,T.with,.5)},red:t>T.with?['n1','n1-r3','r3-n1']:[]});
 h+=circ(PN[0]-10,PN[1]-8,86,p(t,T.paras,.5)*(t<T.rul1?1:1),'red')+TX(PN[0],PN[1]+140,'para',p(t,T.paras+.2),'fr',50);
 if(t>T.donate&&t<T.rul1)h+=flow(t,PN[0]+10,PN[1]-60,at(PP,'procaine','r1')[0],at(PP,'procaine','r1')[1]-20,p(t,T.donate,.4));
 if(t>T.without&&t<T.rul1)h+=tbar(t,T.without+.2,700,950,220,'potency')+(t>T.potent?tbar(t,T.potent,920,950,560,'','red'):'');
 if(t>T.rul1)h+=TX(420,900,'lipophilic group',p(t,T.lipg),'fr',56)+TX(420,980,'e⁻ donating group',p(t,T.edg),'fr',56)+up(1500,900,p(t,T.up1),'activity');return h});
fx('pen','put',1);fx('pop','paras');fx('pop','with');fx('swish','donate',.7);fx('rise','potent');fx('rise','up1');
shot('ewg','cl',t=>{const sm=t>T.small-.1;if(sm){const k=p(t,T.small,.8);let h=TX(640,700,'C',k,'fr',170)+L('M720 630H1100M720 664H1100',k,'red')+TX(1180,700,'O',k,'fr',170)+TX(640,540,'δ+',p(t,T.small+1.2),'fr',80)+TX(1180,540,'δ−',p(t,T.small+1.2),'fr',80);h+=TX(700,900,'donor: more polarized',p(t,T.small+2),'',56)+TX(700,985,'acceptor: less polarized',p(t,T.small+4.2),'',56);return h}
 const cx=620,cy=640,R=150;const at6=(i,r)=>[cx+Math.cos((i*60-90)*Math.PI/180)*r,cy+Math.sin((i*60-90)*Math.PI/180)*r];let h=G(0,0,hexa(cx,cy,R,p(t,T.ewg,.8)))+L(`M${cx} ${cy-R}V${cy-R-60}`,p(t,T.ewg+.5,.3))+TX(cx,cy-R-76,'ester',p(t,T.ewg+.5),'',56);
 for(const[i,ok,lab]of[[1,1,'ortho'],[5,1,'ortho'],[3,1,'para'],[2,0,'meta'],[4,0,'meta']]){const[x,y]=at6(i,R+58),a=T.op+(ok?(lab==='para'?.7:.2):1.4);h+=ok?circ(x,y,40,p(t,a,.4),'red')+TX(x,y+18,'−',p(t,a,.4),'fr',60):cross(x,y,24,p(t,a,.4),'',10);const[u,v]=at6(i,R+170);h+=TX(u,v+(i===3?-30:16),lab,p(t,a),ok?'fr':'',44)}
 h+=dn(1200,640,p(t,T.ldown),'lipophilicity')+up(1580,640,p(t,T.aup),'activity');if(t>T.only)h+=TX(1390,980,'only for esters',p(t,T.only),'fr',60);return h});
fx('pen','ewg',.8);fx('pop','op+.2');fx('pop','op+.9');fx('snap','op+1.5');fx('fall','ldown');fx('rise','aup');fx('pop','only');
// ---- chlorine
const C1=at(CH,'chloroprocaine','c1');
shot('cl','pred',t=>{const on=t>T.clin+.55;let h=mol('chloroprocaine',{...CH,k:p(t,T.pro,1),vis:{cl:on?1:0},red:['cl','r1-cl'].concat(t>T.hungry?['c1']:[])})+(t>T.clin?dropCl(t,T.clin):'');
 if(t>T.orth&&t<T.pull)h+=circ(clxy[0],clxy[1],70,p(t,T.orth,.4),'red')+TX(clxy[0]-190,clxy[1]+16,'ortho',p(t,T.orth+.2),'fr',56);
 if(t>T.pull)h+=flow(t,C1[0]-10,C1[1]-70,clxy[0]+50,clxy[1]+20,p(t,T.pull,.4));
 if(t>T.hungry)h+=circ(C1[0],C1[1],54+Math.sin(t*5)*5,p(t,T.hungry,.5),'red')+TX(C1[0]+6,C1[1]+130,'δ+',p(t,T.hungry+.4),'fr',76);
 if(t>T.nuc)h+=drop(lerp(1750,1500,p(t,T.nuc)),420+wob(t,1,8)[1],60)+TX(1500,560,'water',p(t,T.nuc+.4),'',52);
 h+=TX(960,1010,t>T.clin?'chloroprocaine':'procaine',p(t,T.pro+.6),'',56);return h});
fx('pen','pro',1);fx('thud','clin+.55');fx('pop','orth');fx('swish','pull',.8);fx('pop','hungry');fx('pop','nuc');
const A2=fit('procaine',900,450,1000,280,95),B2=fit('chloroprocaine',900,830,1000,330,95);
const race=(t,h0)=>{const a=T.att+.75,b=t>a+.05?back((t-T.brk)/.4)*(t>T.brk?1:0):0;const cA=at(A2,'procaine','o2'),cB=at(B2,'chloroprocaine','o2');
 let h=mol('procaine',{...A2,k:h0})+mol('chloroprocaine',{...B2,k:h0,red:['cl','r1-cl'],off:off('o2 c2 c3 n2 c4 c5 c6 c7',b*90,b*30)});
 if(t>T.att-.5)h+=fly(t,T.brk-.05,cB[0]-20,cB[1]-20,'hit')+fly(t,T.brk+.1,cA[0]-10,cA[1]-30,'bounce')+fly(t,T.still+.7,cA[0]-10,cA[1]-30,'bounce');
 h+=TX(1650,470,'procaine',h0,'',50)+TX(1650,860,'chloroprocaine',h0,'',50);
 if(t>T.still)h+=tick(1650,560,p(t,T.still));if(t>T.brk)h+=TX(1650,940,'broken',p(t,T.brk+.2),'fr',50);
 if(t>T.short)h+=tbar(t,T.short,300,1035,160,'','red',.5)+TX(500,1050,'short',p(t,T.short+.2),'fr',46,'start')+tbar(t,T.short,300,640,760,'','',.9);return h};
shot('pred','clock',t=>race(t,p(t,T.pred-.1,.8)));
fx('swish','brk-.6',.5);fx('crack','brk');fx('boing','brk+.15');fx('boing','still+.7');fx('fall','short');
shot('clock','rebel',t=>{const h0=t<T.nine?(t-T.clock)*560:0;return ob('clock',960,660,p(t,T.clock,.9),1.75,{h:t<T.nine?h0%360-90:-90,nine:t>T.nine})+(t>T.nine?TX(1500,690,'9',back((t-T.nine)/.35),'fr ax',260)+arrow(1400,650,740,660,0):'')});
fx('pen','clock',.8);for(let i=0;i<6;i++)fx('tick',T.clock+.9+i*.4);fx('hit','nine');
// ---- articaine
const AR=fit('articaine',900,650,1150,640,130);
const five=(x,y,r,k,c='')=>{let d='';for(let i=0;i<5;i++){const a=(-90+i*72)*Math.PI/180;d+=(i?'L':'M')+n1(x+Math.cos(a)*r)+' '+n1(y+Math.sin(a)*r)}return L(d+'Z',k,c)};
shot('rebel','art-.2',t=>{const f=t>T.five-.1;let h='';[0,1,2,3].forEach(i=>{h+=O(f?.35:1,hexa(330+i*250,560,90,p(t,T.rebel+.6+i*.2,.6)))});
 if(f)h+=five(1500,600,150,p(t,T.five,.8),'red')+G(1500,450,`<circle r="52" fill="#F4F0E8"/>`+TX(0,30,'S',1,'fr',96),1,0,p(t,T.five+1.2,.4))+TX(1500,830,'5 corners, 1 sulfur',p(t,T.five+1.3),'fr',50);if(t>T.onlyt)h+=TX(960,1000,'the ONLY one',p(t,T.onlyt),'',64);return h});
fx('blip','rebel+.6');fx('blip','rebel+.8');fx('blip','rebel+1');fx('blip','rebel+1.2');fx('pen','five',.8);fx('pop','five+1.2');
const RT='s a2 a3 a4 a5 m1';
shot('art-.2','frame',t=>{const cut=t>T.cutit+.6,dead=t>T.inact;const red=t<T.alink?sp('s'):t<T.side?sp('n1 c1 o1'):sp('e1 e2 e3 e4');const b=cut?back((t-T.cutit-.6)/.4):0;const e=at(AR,'articaine','e3');
 let h=O(dead?.45:1,mol('articaine',{...AR,k:p(t,T.art-.2,1.5),red,off:off('e3 e4',b*80,b*50)}));
 if(t>T.lipa&&t<T.pk)h+=TX(440,420,'loves fat more',p(t,T.lipa+.4),'fr',52);
 if(t>T.alink&&t<T.side)h+=TX(1480,860,'amide',p(t,T.alink+1),'fr ax',100);if(t>T.side)h+=TX(1560,420,'ester',p(t,T.side+.8),'fr ax',100);
 if(t>T.cutit-.1&&t<T.cutit+1.1)h+=scis(e[0]-60,e[1]-150,p(t,T.cutit-.1,.3),cut?4:26,1.1,-80);
 if(t>T.sum)h+=tbar(t,T.sum+1,1330,850,250,'')+TX(1330,810,'potency: intermediate',p(t,T.sum+1),'',44,'start')+tbar(t,T.sum+2.6,1330,980,110,'','red')+TX(1330,940,'duration: short',p(t,T.sum+2.6),'fr',44,'start');
 if(t>T.sulf)h+=circ(...at(AR,'articaine','s'),66,p(t,T.sulf,.4),'red')+TX(480,360,'S: no allergy signal',p(t,T.sulf+.6),'fr',50);return h});
fx('pen','art-.2',1.2);fx('pop','lipa+.4');fx('pop','alink');fx('pop','side');fx('snap','cutit+.6');fx('fall','inact');
shot('frame','rule',t=>ob('frame',960,680,p(t,T.frame,1),1.35));fx('pen','frame',1);
shot('rule','s9',t=>{let h='';const k=c=>p(t,T[c]-.1,.6);h+=G(360,640,hexa(0,0,110,k('r1'))+L('M-96 56L-160 92',k('r1'),'red')+TX(-215,130,NH2$,k('r1'),'fr',64)+L('M96 -56L150 -88',k('r1'))+up(0,300,k('r1'),'')+'');h+=G(960,640,hexa(0,0,110,k('r2'))+L('M0 -110V-170',k('r2'),'red')+TX(0,-185,'Cl',k('r2'),'fr',76)+L('M96 -56L150 -88',k('r2'))+tbar(t,T.r2,-120,270,90,'','red'));h+=G(1560,640,five(0,0,120,k('r3'),'red')+G(0,-120,`<circle r="44" fill="#F4F0E8"/>`+TX(0,26,'S',1,'fr',80),1,0,k('r3')));return h});
fx('pop','r1');fx('pop','r2');fx('pop','r3');
rep('s9','s9b','lip','site-.2',[700,280,1100,740]);rep('s9b','s10','little-.5','put',[200,320,1540,720]);
rep('s10','s10b','with-.3','ewg',[250,300,1500,760]);rep('s10b','s11','op','small-.1',[250,280,1550,760]);
rep('s11','s12','brk-1','clock',[250,280,1620,800]);rep('s12','s12b','five','art-.2',[1200,400,600,460]);rep('s12b','end+2','side','sum',[300,300,1450,760]);
