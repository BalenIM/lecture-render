tag('start','what-.2','1. The pain message');
// ---- hook
shot('start','what',t=>{let h=wall(p(t,0,2.2),0,{lab:1});const nx=1500,ny=330;
 const k=p(t,T.needle-.4,.9),push=pi(t,T.needle+.7,1.2);h+=syringe(nx,ny,-24,k,push);
 h+=TX(CX,850,'?',p(t,T.start+1.6),'fr ax',150)+O(cl((T.needle-t)*2+1),arrow(CX+190,850,CX+80,850,p(t,1,.8),'red',12,34));
 for(let i=0;i<7;i++){const s=T.needle+.8+i*.17,q=(t-s);if(q<0)continue;const[wx,wy]=wob(t,i,7),e=p(t,s,1);let x=lerp(nx,560+i*150,e)+wx,y=lerp(ny,350+(i%2)*80,e)+wy;const tr=T.how+.2+i*.42;if(i%2&&t>tr&&t<tr+.9){const z=(t-tr)/.9;y+=Math.sin(z*Math.PI)*70}h+=dg(x,y,1)}
 return h});
fx('pen','start',1.6);fx('pop','needle+.8');fx('pop','needle+1.2');for(const d of['how+.6','how+1.5','how+2.3'])fx('thud',d);
// ---- definition
const person=(t,k,o)=>body(820,560,k,o);
const PATHN=t=>'M968 560C1010 500 985 470 940 455C880 440 842 410 826 385';
shot('what','where',t=>{const k=p(t,T.what,1.6);const numb=t>T.region+.3&&t<T.rev+2.6;let h=person(t,k,{eyes:1});
 h+=TX(1290,420,sbs('L','')+'ocal',p(t,T.what+.3),'',84)+TX(1290,520,'anesthetic',p(t,T.what+.6),'',84);
 const r=p(t,T.region,.8);h+=O(numb?1:cl((T.rev+3-t)*2),circ(985,650,74,r,'red'));
 if(t>T.awake)h+=TX(1290,700,'awake',p(t,T.awake+.4),'',64)+circ(1240,600,20,p(t,T.awake+.5),'','none')+circ(1240,600,6,p(t,T.awake+.8),'','#16161A')+circ(1330,600,20,p(t,T.awake+.5),'','none')+circ(1330,600,6,p(t,T.awake+.8),'','#16161A');
 // message from hand to head: blocked, then back
 const blk=t>T.region+.3&&t<T.rev+2.6;const u=((t-T.what)*.8)%1;if(t>T.def){const K=[[0,985,690],[.35,952,560],[.6,900,455],[1,826,360]];const[x,y]=kf(blk?Math.min(u,.12):u,K,x=>x);h+=circ(x,y,13,1,'red','#D8281C')}
 if(t>T.rev+2.6)h+=TX(1290,830,'the feeling comes back',p(t,T.rev+2.7),'fr',54);
 return h});
fx('pen','what',1.3);fx('pen','region',.6);fx('pop','awake+.5');fx('pop','rev+2.7');
// ---- where
const spine=(t,k)=>{let h='';for(let i=0;i<5;i++){const y=300+i*140;h+=L(`M560 ${y}h190q14 48 0 96h-190q-14 -48 0 -96Z`,k*3-i*.4)+L(`M1080 ${y+30}l170 26l-8 50l-162 -16Z`,k*3-i*.4-.4)}
 h+=`<path d="M800 270H1010V1010H800Z" fill="#fff" opacity="${cl(k)}"/>`+L('M800 270V1010M1010 270V1010',k*2-.6)+L('M870 270V1010M930 270V1010',k*2-.9,'',6)+TX(900,250,'spinal fluid',Math.min(k*2-1,(T.sed-t)*3),'',36);return h};
shot('where','spin-.3',t=>{let h=person(t,1,{eyes:1});const s=p(t,T.small,.7),g=p(t,T.regi,.8);
 const a=t<T.regi-.1;if(a)h+=circ(968,540,36,s,'red')+syringe(1002,536,-14,s,pi(t,T.small+.8,1))+TX(1290,700,'small area',p(t,T.small+.5),'',54);
 else{h+=L('M846 460C930 464 950 500 956 560L980 730',g,'red',15)+TX(1330,970,'= one region',p(t,T.regi+3.6),'',54);const w=t<T.regi+1.6;h+=w?syringe(930,470,-24,g,pi(t,T.regi+.6,.8)):syringe(980,660,-10,p(t,T.regi+1.6,.5),pi(t,T.regi+2,1));
 h+=TX(1330,810,w?'around nerves':'into veins',1,'',54);if(t>T.regi+2.6&&t<T.bier)h+=TX(1330,885,'arms, neck, legs',p(t,T.regi+2.6),'',44)}return h});
fx('pop','small');fx('pen','regi',.8);
shot('spin-.3','normal',t=>{const k=p(t,T.spin-.3,1.2);let h=spine(t,k);const e=t>=T.epi-.2,tip=e?lerp(900,1034,p(t,T.epi-.2,.6)):900;
 h+=syringe(tip,600,-8,p(t,T.spin+.4,.5),e?pi(t,T.epi+.6,1):pi(t,T.spin+1,.9)*(1));
 const n=e?p(t,T.epi+.7,.9):p(t,T.spin+1.1,.8);for(let i=0;i<9;i++){const x=e?1044+(i%2)*18:830+(i*53)%150,y=600+(i-4)*(e?26:42)*n;h+=circ(x,y,9,n>0?1:0,'red','#D8281C')}
 h+=TX(1500,880,e?'just outside':'inside the fluid',p(t,e?T.epi+.5:T.spin+1.1),'',54);return h});
fx('pen','spin-.3',1);fx('swish','epi-.2',.4);
// ---- normal nerve
const burst=(x,y,k,s=1)=>G(x,y,L('M0 -90L22 -38L78 -60L48 -8L96 24L40 30L46 88L2 48L-40 90L-40 34L-94 30L-52 -6L-82 -56L-26 -38Z',k*1.2,'red')+TX(0,14,'PAIN',k*2-1,'fr',30),s);
const wave=(x,y,k,s=1)=>G(x,y,L('M-90 0H-40L-16 -58L18 50L40 0H92',k,'red',12),s);
const NA=[...Array(9)].map((_,i)=>[560+i*98,350+(i*37)%90]);
const nerve=(t,o)=>{ // o: open 0..1, t0 rush start (null = blocked)
 let h=wall(o.k,o.open,{lab:1})+brain(190,930,o.k*2-1,1,o.hurt?'red':'')+(o.burst>0?burst(1740,880,o.burst):'');
 NA.forEach(([x,y],i)=>{const[a,b]=wob(t,i,6),s=o.rush==null?1e9:o.rush+i*.22;if(t<s)h+=na(x+a,y+b,cl(o.k*3-1.5));else{const e=kf(t,[[s,x+a,y+b],[s+.45,CX,470],[s+.8,CX,770],[s+1.5,700+i*68,820+(i*53)%130]]);h+=na(e[0],e[1])}});return h};
shot('normal','if',t=>{const k=p(t,T.normal+.4,2),op=back((t-T.open)/.4),run=t>=T.run?pi(t,T.run,1.5):0,hurt=t>T.brain-.1;
 let h=nerve(t,{k,open:t>=T.open?op:0,rush:T.rush-.1,burst:p(t,T.ouch-.1,.5),hurt});
 if(t>T.gate&&t<T.ouch)h+=O(1,circ(CX,610,215,p(t,T.gate,.8),'red'));
 if(t>T.rush+1.6)for(let i=0;i<5;i++)h+=TX(1170+i*110,790,'+',p(t,T.rush+1.7+i*.12),'fr',74);
 if(t>T.ap)h+=wave(lerp(CX-60,370,run),770,p(t,T.ap,.7),1.1);
 if(hurt)h+=TX(410,960,'pain!',back((t-T.brain+.1)/.35),'fr',62);
 return h});
fx('pen','normal+.4',1.8);fx('pop','gate');fx('hit','ouch-.05');fx('pop','open');for(let i=0;i<8;i++)fx('blip','rush+'+(.1+i*.22).toFixed(2));fx('swish','run',1.4);fx('hit','brain');
// ---- plug
shot('if','jobs',t=>{const pl=p(t,T.if+1.0,.6),f=pi(t,T.nodep,.5);let h=nerve(t,{k:1,open:1,rush:null,burst:1,hurt:false});
 const y=lerp(1000,640,pl);if(t>T.if+1)h+=dg(CX,y,1,{s:1.45});
 NA.forEach(([x,y2],i)=>{const s=T.plug-.1+i*.5;if(i<4&&t>s&&t<s+1){const z=(t-s),q=z<.4?[lerp(1180,CX+20,z/.4),lerp(380,470,z/.4)]:[CX+20+(z-.4)*420*(i%2?1:-1),470-(z-.4)*260];h+=na(q[0],q[1],cl((1-z)*3))}});
 const row=(x,a,w)=>TX(x+30,985,w,p(t,a),'',44)+(t>a?cross(x+30-w.length*10.4-48,970,28,p(t,a+.25,.4)):'');
 h+=row(530,T.nodep,'depolarisation');h+=row(960,T.noap,'action potential');h+=row(1400,T.nopain,'pain, touch');
 return h});
fx('thud','if+1.5');for(const c of['plug+.3','plug+.8','plug+1.3'])fx('blip',c);for(const c of['nodep+.3','noap+.3','nopain+.3'])fx('snap',c);
// ---- two jobs, the drug's journey
const HP=[[640,860],[760,960],[1130,930],[1250,840],[1420,950],[520,960]];
const journey=(t,a)=>{ // a: {ch,ne,slip,tk,jump,blk}
 let h=wall(1,1,{lab:1});
 const D=[[430,1],[600,0],[760,1],[1180,0],[1340,1],[1500,0],[1660,0]];
 D.forEach(([x,pl],i)=>{const[wa,wb]=wob(t,i,7);if(i===3)return;let y=400+(i%2)*40+wb;if(pl){for(const s of[a.ch+i*.25,a.ch+2.2+i*.25])if(t>s&&t<s+.8)y+=Math.sin((t-s)/.8*Math.PI)*75}else if(i!==3&&t>a.slip+.2*i){const e=pi(t,a.slip+.2*i,1.6);y=lerp(y,850+(i%3)*50,e)}h+=dg(x+wa,y,pl)});
 HP.forEach(([x,y],i)=>{const[wa,wb]=wob(t,i+9,8);if(i===2&&t>a.tk)return;h+=hp(x+wa,y+wb,1)});
 const pos=kf(t,[[a.ne,1180,420],[a.ne+.9,1180,500],[a.slip,1180,560],[a.slip+1.1,1180,850],[a.tk-.3,1180,890],[a.jump,1180,880],[a.jump+.35,CX+30,940],[a.blk,CX,640]]);
 const pl=t>=a.tk?back((t-a.tk)/.3):0;h+=dg(pos[0],pos[1],pl,{s:lerp(1,1.45,pi(t,a.tk,.5))});
 if(t>a.blk){const u=((t-a.blk)*.9)%1.1;h+=na(CX+Math.sin(u*3)*0,u<.4?lerp(330,470,u/.4):lerp(470,330,(u-.4)/.6),1)+cross(CX,455,40,p(t,a.blk+.3,.4))}
 return h};
shot('jobs','rule',t=>{const A={ch:T.ask+.3,ne:T.neutral-.2,slip:T.slip-.3,tk:T.takes,jump:T.jump,blk:T.block+.05};
 if(t<T.ask-.1){let h=wall(1,1,{lab:1});h+=dg(1180,400,0,{s:1.1});h+=O(cl((T.ask-t)*3),arrow(1250,430,1250,840,p(t,T.job1,.8),'red',13,36)+TX(1310,470,'1',p(t,T.job1),'fr ax',90));if(t>T.job2)h+=L('M1200 900C1120 980 1000 960 966 800',p(t,T.job2,.8),'red',13)+L('M940 834L966 796L996 830',p(t,T.job2+.5,.3),'red',13)+TX(1110,1040,'2',p(t,T.job2),'fr ax',90);return h}
 if(t>=T.inact)return inact(t);
 let h=journey(t,A);
 if(t>T.alk&&t<T.slip)h+=TX(1700,300,'more alkaline',p(t,T.alk+.8),'',40);if(t>T.acid&&t<T.active)h+=TX(1690,1000,'more acidic',p(t,T.acid+.3),'fr',40);
 return h});
const inact=t=>{const f=(cx,closed)=>{const g=closed?p(t,T.inact+4.3,.6):0;return mem(cx-370,cx-180,WY,WH)+mem(cx+190,cx+370,WY,WH)+chan(1,1,cx)+L(`M${cx+150} ${WY+WH+60}C${lerp(cx+230,cx+120,g)} ${WY+WH+120} ${lerp(cx+190,cx+20,g)} ${lerp(WY+WH+230,WY+WH+100,g)} ${lerp(cx+110,cx-50,g)} ${lerp(WY+WH+230,WY+WH+64,g)}`,1,'red',18)};
 let h=f(480,false)+f(1400,true)+TX(480,1010,'normal: gate open',p(t,T.inact+2.2),'',44);if(t>T.inact+3.6)h+=dg(1400,640,1,{s:1.4})+TX(1400,1010,'with the drug: closed',p(t,T.inact+3.9),'',44);return h};
fx('pop','job1');fx('pop','job2');fx('thud','ask+.9');fx('thud','ask+1.4');fx('swish','slip-.2',.9);fx('pop','takes');fx('swish','jump',.5);fx('thud','block+.05');fx('pop','inact+4.3');
shot('rule','s2',t=>{const A={ch:T.r1-1,ne:T.r1-.9,slip:T.r1-.1,tk:T.r2-.35,jump:T.r2+.1,blk:T.r2+.75};let h=journey(t,A);if(t>T.r3-.1)h+=arrow(CX,1040,CX,800,p(t,T.r3-.1,.5),'red',16,44);return h});
fx('swish','r1-.1',.8);fx('thud','r2+.75');fx('pop','r3');
// ---- slides: the same pictures again
rep('s2','s2b','what+.8','rev+3.4',[520,280,1000,720]);rep('s2b','s3','small','normal',[500,230,1230,800]);
rep('s3','s3b','ouch','if',[20,250,1880,800]);rep('s3b','s4','if+1','jobs',[20,250,1880,800]);
rep('s4','s4b','jump-1','inact',[330,280,1300,760]);rep('s4b','s5','plug-.5','jobs',[330,280,1300,760]);
rep('s5','s5b','neutral','inact',[330,280,1300,760]);rep('s5b','end+2','r1','s2',[330,280,1300,760]);
