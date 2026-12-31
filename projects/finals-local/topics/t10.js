tag('start','q-.1','10. The whole story');
const HP0=[[640,860],[760,960],[1130,930],[1420,950],[520,960]];
// a: outside · b,c: neutral crosses · d: takes H+, blocks · e: no pain   (one growing map)
shot('start','f-.1',t=>{let h=wall(p(t,T.start,1.6),1,{lab:1});for(const[i,x]of[430,600,760,1340,1500,1660].entries()){const[u,v]=wob(t,i,7);h+=dg(x+u,395+(i%2)*45+v,t>T.b+.3?(i%2):0,{o:p(t,T.a+.2+i*.08,.3)})}
 if(t>T.b)h+=TX(960,345,'pKa',p(t,T.b),'fr ax',90);HP0.forEach(([x,y],i)=>{const[u,v]=wob(t,i+9,8);h+=hp(x+u,y+v,p(t,T.a+.6))});
 const P=kf(t,[[T.c-.2,1180,420],[T.c+1.1,1180,880],[T.d+.8,1180,890],[T.d+1.6,CX+20,950],[T.d+2.2,CX,640]]);h+=dg(P[0],P[1],t>T.d+.7?back((t-T.d-.7)/.3):0,{s:1.45,o:p(t,T.a+.2)});
 if(t>T.e){h+=na(CX,390,p(t,T.e))+cross(CX,440,40,p(t,T.e+.2,.4))+brain(190,930,p(t,T.e+.4),1)+TX(420,950,'no pain',p(t,T.e+1.4),'fr',60)}return h});
fx('pen','start',1.4);fx('pop','b');fx('swish','c',1);fx('pop','d+.7');fx('thud','d+2.2');fx('snap','e+.3');
const GP=fit('procaine',560,470,860,270,85),GL=fit('lidocaine',560,850,860,330,85);
shot('f-.1','i-.1',t=>{const b=t>T.g+.9?back((t-T.g-.9)/.4):0,d=t>T.h+1.6?back((t-T.h-1.6)/.4):0;let h=mol('procaine',{...GP,k:p(t,T.f,.8),off:off('o2 c2 c3 n2 c4 c5 c6 c7',b*70,b*20),red:t>T.g?sp('c1 o1 o2'):[]})+mol('lidocaine',{...GL,k:p(t,T.f+.4,.8),off:off('c1 o1 c2 n2 c4 c5 c6 c7',d*60,-d*16),red:t>T.h?sp('n1 c1 o1'):[]});
 h+=TX(1200,440,'ester: plasma, fast',p(t,T.g+.4),'fr',58,'start')+TX(1200,530,'PABA → allergy',p(t,T.g+2.2),'ax',100,'start')+TX(1200,820,'amide: liver, slow',p(t,T.h+.4),'fr',58,'start')+liver(1480,950,p(t,T.h+.8,.6),.7);return h});
fx('pen','f',1);fx('snap','g+.9');fx('hit','g+2.2');fx('crack','h+1.6');
shot('i-.1','n-.1',t=>{const c=(i,a,l,r,f)=>{const x=285+i*450,k=p(t,a,.5);return card(x,680,420,620,k)+(k>0?f(x,k):'')+TX(x,900,l,k*2-1,'',46)+TX(x,965,r,k*2-1,'fr',50)};const m=(n,x,k,red,y=600)=>mol(n,{...fit(n,x,y,380,330,56),k:k*2,red:sp(red),w:7});
 let h=t<T.j-.2?plan(960,650,p(t,T.i,.8),{s:1.6,r:Math.floor(t*2)%3===0?'red':'',l:Math.floor(t*2)%3===1?'red':'',a:Math.floor(t*2)%3===2?'red':''}):'';h+=c(0,T.j-.1,'one chlorine','shorter',(x,k)=>m('chloroprocaine',x,k,'cl r1-cl'))+c(1,T.k-.1,'two methyls','stable',(x,k)=>m('lidocaine',x,k,'m1 m2 r1-m1 r5-m2'))+c(2,T.l-.1,'no amine tail','benzocaine',(x,k)=>m('benzocaine',x,k,'c2 c3'))+c(3,T.m-.1,'longer tail','stronger, heart risk',(x,k)=>m('bupivacaine',x,k,'n2-t1 t1 t2 t3 t4'));return h});
for(const c of['j','k','l','m'])fx('thud',c);
shot('n-.1','end+2',t=>{if(t>T.q-.1){let h='';for(let i=0;i<10;i++){const k=back((t-T.q-.4-i*.13)/.3);if(k>0)h+=G(330+(i%5)*315,560+Math.floor(i/5)*270,circ(0,0,100,1,i===Math.floor((t*6)%10)?'red':'')+TX(0,42,i+1,1,'ax',120),k)}return h}
 return dg(960,620,Math.floor((t-T.n)/1.1)%2,{s:4,o:p(t,T.n,.4)})+TX(960,920,'live, and die',p(t,T.n+3),'fr',70)});
fx('pop','n');for(let i=0;i<10;i++)fx('blip',T.q+.4+i*.13);
