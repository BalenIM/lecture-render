tag('start','lin-.1','4. The linker');
const LS_=125,LM={x:640,y:650,s:LS_},LA=(id)=>at(LM,'lidocaine',id),HIT=[LA('n1')[0]+75,LA('n1')[1]-20];
const lids=(t,a,g=0,j=0)=>lid(872,LM.y-135-g*420+j,p(t,a,.7),0,1.05,-g*60,1-g*g)+lid(872,LM.y+135+g*300-j,p(t,a+.2,.7),1,1.05,g*60,1-g*g);
const lido=(t,o={})=>mol('lidocaine',{...LM,...o});
const attack=(t,a,mode,y=0)=>fly(t,a,HIT[0]+(mode==='bounce'?0:10),HIT[1]-(mode==='bounce'?150:40),mode)+fly(t,a+.1,HIT[0]+(mode==='bounce'?0:10),HIT[1]+(mode==='bounce'?200:60),mode,{y0:HIT[1]+420});
shot('start','lin-.1',t=>{let h=lido(t,{k:p(t,T.start,1.5)});if(t>T.water-.2)h+=drop(1500,430+Math.sin(t*4)*10,60,p(t,T.water-.2,.3))+drop(1500,930+Math.sin(t*4+1)*10,60,p(t,T.water-.1,.3));if(t>T.who0)h+=TX(872,470,'?',p(t,T.who0),'fr ax',130)+TX(872,960,'?',p(t,T.who0+.2),'fr ax',130);return h});
fx('pen','start',1.3);fx('pop','water-.1');fx('pop','who0');
shot('lin-.1','back',t=>{const n=t<T.grow?2:Math.min(6,2+Math.floor((t-T.grow)/.55)+1);const four=t>T.four-.1;const y=four?430:620;let h=hexa(330,y,95,p(t,T.lin,.6))+L(`M412 ${y}H480`,p(t,T.lin+.2,.4))+L(`M480 ${y-58}H740V${y+58}H480Z`,p(t,T.lin+.3,.6),t<T.grow?'red':'')+TX(610,y+16,t<T.grow&&Math.floor((t-T.lin)/1)%2?'amide':'ester',p(t,T.lin+.6),'fr',50)+zz(740,y,n,1,'red',95);const x=740+n*95*.87;h+=TX(x+40,y+(n%2?-47:0)+26,'N',1,'',80)+TX(1500,y+20,n+' carbons',p(t,T.grow),'fr',56);
 if(four)[['u1','lipid solubility'],['u2','protein binding'],['u3','duration'],['u4','toxicity']].forEach(([c,l],i)=>{h+=up(290+i*450,740,p(t,T[c]-.05),l,{sz:i===3?60:50})});if(t>T.u4)h+=circ(1640,800,170,p(t,T.u4+.6,.5),'red');return h});
fx('pen','lin',.9);for(let i=0;i<4;i++)fx('blip',T.grow+i*.55);for(const c of['u1','u2','u3','u4'])fx('rise',c);
shot('back','tk',t=>{const two=t>T.two-.1&&t<T.lids,am=t>T.amide-.1&&t<T.who;let h=lido(t,{k:p(t,T.back,.8),red:two?sp('m1 m2'):am||t>T.stab?sp('n1 c1 o1'):[]});
 for(const a of[T.atk,T.atk+1,T.amide+.2])h+=attack(t,a,'hit');
 if(t>T.up-.1&&t<T.lids)h+=arrow(1150,360,850,LA('m1')[1]-20,p(t,T.up-.1,.5),'red',11);if(t>T.down-.1&&t<T.lids)h+=arrow(1150,960,850,LA('m2')[1]+20,p(t,T.down-.1,.5),'red',11);
 if(t>T.lids-.4){const j=a=>t>a&&t<a+.35?-14*Math.sin((t-a)/.35*Math.PI):0;h+=lids(t,T.lids-.4,0,j(T.lid1)+j(T.lid2))}
 h+=attack(t,T.bnc,'bounce')+attack(t,T.bnc+1.2,'bounce');if(t>T.suf)h+=tbar(t,T.suf,620,1015,900,'time');return h});
fx('swish','atk-.5',.5);fx('thud','atk');fx('thud','atk+1');fx('thud','amide+.2');fx('pop','two');fx('pen','lids-.4',.9);fx('clink','lid1');fx('clink','lid2');fx('boing','bnc');fx('boing','bnc+1.2');fx('rise','suf',.8);
shot('tk','eti',t=>{const g=pi(t,T.tk+.2,1),b=t>T.snap?back((t-T.snap)/.4):0;const o=LA('n1');let h=lido(t,{vis:{m1:1-g,m2:1-g},red:t>T.brks?sp('n1 c1 o1'):[],off:off('c1 o1 c2 n2 c4 c5 c6 c7',b*95,-b*25)});if(g<1)h+=lids(t,0,g);h+=attack(t,T.snap-.05,'hit');if(t>T.nen)h+=tbar(t,T.nen,620,1015,150,'time','red')+TX(810,1030,'too short',p(t,T.nen+.5),'fr',50,'start');return h});
fx('swish','tk+.2',.9);fx('swish','snap-.6',.5);fx('snap','snap');fx('fall','nen',.7);
// ---- etidocaine
const ET=fit('etidocaine',800,600,1200,560,130);
shot('eti','conf',t=>{const v={e1:p(t,T.ea,.5),e2:p(t,T.ea+.3,.5),c8:p(t,T.eb,.5)};let h=mol('etidocaine',{...ET,k:p(t,T.eti,1.1),vis:v,red:sp('e1 e2 c8 c2-e1 c7-c8')});if(t>T.ea&&t<T.pre)h+=circ(at(ET,'etidocaine','e1')[0]+20,at(ET,'etidocaine','e1')[1]+20,110,p(t,T.ea+.4,.5)*(t<T.ename?1:0),'red');if(t>T.eb&&t<T.ename)h+=circ(at(ET,'etidocaine','c8')[0],at(ET,'etidocaine','c8')[1],70,p(t,T.eb+.3,.5),'red');
 h+=up(1500,430,p(t,T.o1),'quicker onset',{sz:46})+(t>T.o2?up(1760,430,p(t,T.o2),'half-life',{sz:46}):'')+(t>T.o3?up(1630,800,p(t,T.o3),'potency',{sz:46}):'');return h});
fx('pen','eti',1);fx('pop','ea+.2');fx('pop','eb');fx('rise','o1');fx('rise','o2');fx('rise','o3');
shot('conf','tag',t=>{const n=(x,c,nn,l,s)=>{const k=p(t,T[c]-.1,.6);return card(x,640,760,440,k)+TX(x,500,s,k,'',52)+TX(x-250,682,'N',k,'',84)+zz(x-205,655,nn,k,'red',120)+TX(x,820,l,p(t,T[c]+.6),'fr',60)};return n(520,'but',4,'butyl: 4 carbons','slide text')+n(1400,'prop',3,'propyl: 3 carbons','slide drawing')+TX(960,690,'?',p(t,T.askt),'fr ax',150)});
fx('pop','but');fx('pop','prop');fx('pop','askt');
shot('tag','rule',t=>ob('label',940,700,p(t,T.tag,1),1.5)+TX(1420,560,'extra tail',p(t,T.tag+2.4),'fr',64,'start'));fx('pen','tag',1);
shot('rule','s13',t=>{const b=t>T.r2-.1;let h='';if(!b)h=lido(t,{k:9})+lids(t,T.r1);else{h=hexa(420,640,95,1)+L('M502 640H570M570 582H800V698H570Z',1)+zz(800,640,2+Math.min(4,Math.floor((t-T.r2)/.4)),1,'red',95)+up(1500,640,p(t,T.r2+.8),'everything')}return h});
fx('clink','r1+.3');fx('swish','r2',.8);
rep('s13','s13b','lin','grow',[220,480,1500,280]);rep('s13b','s14','grow','later',[180,320,1640,660]);rep('s14','s14b','lids-.5','suf',[400,330,1220,650]);rep('s14b','s15','tk','eti',[400,330,1220,740]);rep('s15','end+2','ea','conf',[180,300,1720,720]);
