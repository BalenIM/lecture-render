tag('start','build-.2','2. Three parts');
const P1=fit('procaine',960,480,1250,330,120),L1=fit('lidocaine',960,850,1250,330,120);
const linkRed=k=>k?{p:sp('c1 o1 o2'),l:sp('n1 c1 o1')}:{p:[],l:[]};
shot('start','build-.2',t=>{const r=linkRed(t>T.build-.9);return mol('procaine',{...P1,y:P1.y-20,k:p(t,T.start+.1,1.6),red:r.p})+mol('lidocaine',{...L1,y:L1.y-30,k:p(t,T.start+.9,1.6),red:r.l})+
 TX(330,470,'3 min',p(t,T.m1+.8),'fr ax',110)+TX(330,850,'hours',p(t,T.m2+.6),'ax',110)});
fx('pen','start',1.8);fx('pop','m1+.8');fx('pop','m2+.6');fx('hit','build-.9');
// ---- plan
const lab3=(t,o={})=>plan(960,600,o.k==null?9:o.k,{s:1.75,r:o.r,l:o.l,a:o.a,lt:o.lt});
const swap=t=>(Math.floor(t/.9)%2?'ester':'amide');
shot('build-.2','real',t=>{const k1=p(t,T.ring-.1,1),k2=p(t,T.link-.1,.8),k3=p(t,T.amine-.1,.8);const cur=t<T.link?'r':t<T.amine?'l':'a';const o={};if(t>T.ring)o[cur]='red';
 let h=t<T.ring-.1?plan(960,600,p(t,T.build,1.4),{s:1.75}):G(0,0,plan(960,600,9,{s:1.75,...o,lt:t>T.linkl?(t<T.linkl+.9?'ester':'amide'):''}));
 h+=TX(385,900,'ring',k1,'ax',100)+TX(385,980,'loves fat',p(t,T.ringl),'fr',56)+TX(960,900,'linker',k2,'ax',100)+TX(960,980,'ester or amide',p(t,T.linkl),'fr',56)+TX(1500,900,'amine',k3,'ax',100)+TX(1500,980,'loves water, takes H⁺',0)+TX(1500,980,'loves water, takes '+H$,p(t,T.aminel),'fr',50);return h});
fx('pen','build',1.4);fx('pop','ring');fx('pop','link');fx('pop','amine');
// ---- real atoms
shot('real','who-.1',t=>{const both=t>T.both-.1;const cP=t<T.pest?PRO.ring:t<T.pch?PRO.est:t<T.pam?PRO.ch:t<T.pname?PRO.am:'',cL=t<T.lamd?LID.ring:t<T.lch?LID.amd:t<T.lam?LID.ch:t<T.lname?LID.am:'';
 let h=mol('procaine',{...P1,vis:V(t,[['pring',PRO.ring],['pest',PRO.est],['pch',PRO.ch],['pam',PRO.am]],.9),red:both?sp(PRO.est):sp(cP)});
 if(t>T.lring-.1)h+=mol('lidocaine',{...L1,vis:V(t,[['lring',LID.ring],['lamd',LID.amd],['lch',LID.ch],['lam',LID.am]],.9),red:both?sp(LID.amd):sp(cL)});
 h+=TX(300,500,'procaine',p(t,T.pname),'',56)+TX(300,870,'lidocaine',p(t,T.lname),'',56);
 if(both)h+=TX(1640,500,'ester',p(t,T.both+.8),'fr ax',100)+TX(1640,870,'amide',p(t,T.both+1.1),'fr ax',100);return h});
for(const c of['pring','pest','pch','pam','lring','lamd','lch','lam'])fx('pen',c,.8);fx('pop','both+.8');fx('pop','both+1.1');
// ---- who does what
shot('who-.1','kill',t=>{const tog=t>T.tog-.1;const y=tog?420:560;const o=t>T.whor&&t<T.whoa?{r:'red'}:t>T.whoa&&!tog?{a:'red'}:tog?{r:'red',a:'red'}:{};let h=G(0,0,plan(960,y,9,{s:tog?1.1:1.6,...o}));
 if(!tog){const k=p(t,T.whor+.4);for(let i=0;i<6;i++){const[a,b]=wob(t,i,9);h+=t>T.whor+.4+i*.15&&t<T.whoa+9?circ(330+(i%3)*105+a,830+Math.floor(i/3)*90+b,30,1,'red','#F4F0E8',7):''}h+=TX(430,1030,'oily: hydrophobicity',k,'fr',50);if(t>T.whoa)h+=hp(lerp(1700,1470,p(t,T.whoa+.2)),lerp(300,520,p(t,T.whoa+.2)),1,1.8)+TX(1440,830,'charge',p(t,T.whoa+.5),'fr',64)}
 else [['d1','ONSET','how fast'],['d2','POTENCY','how little'],['d3','DURATION','how long'],['d4','ADVERSE EFFECTS','the harm']].forEach(([c,a,b],i)=>{const x=285+i*450,k=p(t,T[c]-.1,.5);h+=card(x,800,410,260,k)+TX(x,795,a,k,'ax',i===3?64:88)+TX(x,875,b,k*2-1,'fr',46)});return h});
fx('pop','whor+.4');fx('pop','whoa+.4');for(const c of['d1','d2','d3','d4'])fx('pop',c);
// ---- how it dies
shot('kill','names',t=>{const e=t>T.kest-.1,a=t>T.kamd-.1,cut=T.kest+1.3;let h='';if(!e)return plan(960,640,9,{s:1.6,l:'red'});
 const g=t>cut?back((t-cut)/.4)*60:0;
 h+=G(-g,0,hexa(330,480,80,p(t,T.kest-.1)*2)+L('M400 480H470',1)+L('M590 420H470V540H590',1,'red')+TX(535,498,'est',1,'fr',44),1)+G(g,0,L('M600 420H720V540H600',1,'red')+TX(650,498,'er',1,'fr',44)+L('M720 480H800',1)+TX(840,506,'N',1,'',76),1)+(t<cut+.6?scis(595,lerp(300,440,p(t,cut-.5,.5)),1,t<cut?26:4,1.1,-90):'');
 h+=TX(1000,460,'cholinesterase',p(t,T.kest+.7),'',52,'start')+TX(1000,530,'in tissue and plasma',p(t,T.kest+1.6),'fr',46,'start')+tbar(t,T.t3,330,640,70,'','red',.5)+TX(440,660,'under 3 min',p(t,T.t3+.3),'fr',54,'start');
 if(a)h+=G(0,0,hexa(330,820,80,2)+L('M400 820H470',1)+L('M470 760H720V880H470Z',1)+TX(595,838,'amide',1,'',56)+L('M720 820H800',1)+TX(840,846,'N',1,'',76))+liver(1180,800,p(t,T.kamd+.5,.8),1,'red')+TX(1400,800,'liver',p(t,T.kamd+.9),'',52,'start')+TX(1400,865,'P450 enzymes',p(t,T.kamd+2),'fr',46,'start');
 if(t>T.t13)h+=tbar(t,T.t13,330,980,900,'','red',1.4)+TX(1270,1000,'1 to 3 hours',p(t,T.t13+.8),'fr',54,'start');return h});
fx('swish','kest+.8',.5);fx('snap','kest+1.3');fx('pen','kamd+.4',.8);fx('pop','t3');fx('rise','t13',1.2);
// ---- the red i
const RI='<tspan class="fr">i</tspan>';const AM=[['n1',`L${RI}do`],['n2',`Pr${RI}lo`],['n3',`Et${RI}do`],['n4',`Bup${RI}va`],['n5',`Rop${RI}va`],['n6',`Mep${RI}va`],['n7',`D${RI}bu`]],ES=[['e1','Co'],['e2','Pro'],['e3','Chloropro'],['e4','Tetra'],['e5','Benzo']];
shot('names','coco',t=>{let h='';if(t<T.n1-.3){const k=p(t,T.key,.6);h+=TX(960,720,`L<tspan class="${t>T.redi?'fr':''}">i</tspan>do<tspan class="fg">caine</tspan>`,Math.max(p(t,T.names+1),0),'ax',260);if(t>T.redi+1)h+=L('M650 780V810H980V780',p(t,T.redi+1.6,.6),'red')+TX(815,890,'look here',p(t,T.redi+2),'fr',56);if(t>T.ami)h+=TX(960,1000,`am<tspan class="fr">i</tspan>de`,p(t,T.ami),'ax',110);return h}
 const hd=t<T.noi;h+=L('M960 330V1030',1,'gry',5);AM.forEach(([c,x],i)=>{h+=TX(400,470+i*92,x+'<tspan class="fg">caine</tspan>',p(t,T[c]-.05,.3),'',66,'start')});ES.forEach(([c,x],i)=>{h+=TX(1160,470+i*92,x+'<tspan class="fg">caine</tspan>',p(t,T[c]-.05,.3),'',66,'start')});
 h+=TX(560,375,'AMIDE',1,'ax',84)+TX(1330,375,'ESTER',p(t,T.noi+.2),'ax',84);if(t>T.trap)h+=circ(1366,542,34,p(t,T.trap+1,.4),'red')+cross(1366,542,40,p(t,T.trap+2,.4))+TX(1560,960,'not this i',p(t,T.trap+1.2),'fr',50);return h});
fx('pop','redi');for(const[c]of AM.concat(ES))fx('blip',c);fx('snap','trap+2');
shot('coco','rule',t=>{const d=t>T.dic-.1;return d?ob('coconut',520,680,1,1.1)+TX(520,1020,'cocaine: ester',1,'',56)+ob('dice',1400,680,p(t,T.dic,1),1.4)+TX(1400,1020,'dibucaine: amide',p(t,T.dic+1.4),'',56):ob('coconut',lerp(960,520,pi(t,T.dic-.6,.5)),680,p(t,T.coc-.1,1),1.1)+TX(lerp(960,520,pi(t,T.dic-.6,.5)),1020,'cocaine: ester',p(t,T.coc+1.5),'',56)});
fx('pen','coc-.1',.9);fx('pen','dic',.9);fx('pop','dic+.8');
shot('rule','s6',t=>{const o={r:t>T.r1&&t<T.r2?'red':'',l:t>T.r2&&t<T.r3?'red':'',a:t>T.r3?'red':''};return plan(960,640,9,{s:1.8,...o})});
fx('pop','r1');fx('pop','r2');fx('pop','r3');
rep('s6','s7','ring','real',[180,380,1560,680]);rep('s7','s7b','noi','trap',[1080,290,560,760]);rep('s7b','s8','n1','noi',[330,290,560,760]);
rep('s8','s8b','kest','kamd',[230,320,1250,400]);rep('s8b','s8c','kamd','names',[230,700,1400,360]);rep('s8c','end+2','d1-.2','kill',[60,320,1820,640]);
