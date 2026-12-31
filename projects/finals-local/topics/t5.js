tag('start','use-.1','5. The amine');
const BZ=fit('benzocaine',760,640,1000,460,135),PB=fit('procaine',960,600,1400,440,140);
shot('start','use-.1',t=>{let h='';if(t<T.noam-.1){const y=lerp(960,640,p(t,T.start+.6,.8));return wall(1,1,{lab:1})+dg(CX,y,1,{s:1.45})}
 h=mol('benzocaine',{...BZ,k:p(t,T.noam-.1,1.2)})+O(p(t,T.noam+1,.4),circ(1480,560,110,p(t,T.noam+1,.7),'red')+TX(1480,585,'N ?',1,'fr',76)+cross(1480,560,90,p(t,T.noam+1.8,.4)));if(t>T.works)h+=TX(960,1000,'it works!',p(t,T.works),'fr ax',120);return h});
fx('thud','start+1.3');fx('pen','noam',1);fx('snap','noam+1.9');fx('hit','works');
// ---- the story again
shot('use-.1','bottle',t=>{if(t<T.story-.1){const n=(x,R,l,a)=>{const k=p(t,a,.7);return TX(x,650,'N',k,'fr',150)+L(`M${x-60} 600H${x-190}M${x+60} 600L${x+170} 530`,k)+(R?L(`M${x} 670V790`,k):TX(x+4,775,'H',k,'',100)+'')+TX(x,930,l,k*2-1,'',60)};return n(560,0,'secondary',T.use+1.3)+n(1360,1,'tertiary',T.use+2.2)+(t>T.wb?hp(960,590,1,2)+TX(960,720,'can take '+H$,p(t,T.wb+.3),'fr',50):'')}
 let h=wall(1,1,{lab:1});const P=kf(t,[[T.enter-.2,1340,400],[T.enter+.9,1340,880],[T.acc,1340,890],[T.bel-.1,1340,890],[T.bel+.3,CX+30,960],[T.bel+.9,CX,640]]);const pl=t>T.acc+.2?back((t-T.acc-.2)/.3):0;for(const[x,y]of[[1500,820],[1180,960],[700,900],[560,820]])h+=hp(x+wob(t,x,7)[0],y+wob(t,x,7)[1]);if(t<T.acc+.2)h+=hp(lerp(1560,1390,p(t,T.acc-.4,.6)),lerp(960,860,p(t,T.acc-.4,.6)));h+=dg(P[0],P[1],pl,{s:1.45});if(t>T.quat&&t<T.bel)h+=TX(1480,1010,BH$,p(t,T.quat),'fr ax',110);return h});
fx('pop','use+1.3');fx('pop','use+2.2');fx('pop','wb');fx('swish','enter',.9);fx('pop','acc+.2');fx('thud','bel+.9');
// ---- bottle
const inB=(t,neu,o=1)=>[...Array(8)].map((_,i)=>{const[a,b]=wob(t,i,6);return dg(700+(i%3)*110+a,650+Math.floor(i/3)*105+b,i<neu?0:1,{s:.95,o})}).join('');
const acidH=(t,a,out)=>[...Array(7)].map((_,i)=>{const[x,y]=wob(t,i+4,8);return hp(660+(i*97)%330+x,620+(i*61)%330+y,cl((t-a)*3-i*.3)*(out==null?1:1-cl((t-out)*2-i*.25)),.8)}).join('');
shot('bottle','reb',t=>{const bi=t>T.bic,neu=t>T.mneu?5:0;let h=ob('bottle',820,740,p(t,T.bottle,.9),2,{lv:-70});h+=t>T.many+.6||bi?inB(t,neu,p(t,T.many+.6,.5)):'';if(t>T.acidi)h+=acidH(t,T.acidi+.1,bi?T.less:null);
 if(!bi){h+=TX(1400,560,'acid',p(t,T.acidi+.2),'fr ax',120)+TX(1400,670,'many '+H$,p(t,T.many),'fr',60);if(t>T.sol)h+=TX(1400,800,'charged = soluble',p(t,T.sol),'',56);if(t>T.bad)h+=TX(1400,920,'but it cannot cross',p(t,T.bad+1.2),'fr',56)}
 else if(t<T.h1-.2){const k=p(t,T.bic+.8,.6);h+=G(1240,400,L('M-90 -60H70V90H-90Z',k*1.4)+TX(-10,30,'NaHCO'+'<tspan font-size=".7em" dy=".2em">3</tspan>',k*2-1,'fr',38),1,-35*p(t,T.less-.6,.5));if(t>T.less-.3&&t<T.mneu)for(let i=0;i<10;i++){const u=((t*1.4+i*.1)%1);h+=circ(lerp(1130,850,u),lerp(400,560,u*u),7,1,'','#16161A')}
  if(t>T.mneu)h+=TX(1430,700,'more neutral',p(t,T.mneu),'fr',60);if(t>T.cross)h+=mem(1100,1900,820,120,p(t,T.cross-.2,.4)+.4)+dg(1500,lerp(760,1010,pi(t,T.cross,.9)),0,{s:1.1})}
 else{h+=person1(1330,540,p(t,T.h1-.2,.6),1.5)+TX(1560,560,'less pain',p(t,T.h1),'fr',56,'start');if(t>T.h2-.1)h+=tbar(t,T.h2,1230,860,220,'','red',.5)+TX(1230,980,'faster onset',p(t,T.h2+.2),'fr',56,'start')}return h});
fx('pen','bottle',.9);fx('pop','acidi+.2');fx('blip','many');fx('blip','many+.3');fx('swish','less-.4',.9);fx('pop','mneu');fx('swish','cross',.8);fx('pop','h1');fx('rise','h2');
// ---- benzocaine
const TL='n2 c4 c5 c6 c7 c3x';const cutP=at(PB,'procaine','c3');
shot('reb','teach-.1',t=>{const c=T.cuta+.7,z=t>c?(t-c):0,gone=t>c+1.3;let h='';const gl=p(t,T.non,.5);
 h+=O(1,mol('procaine',{...PB,k:p(t,T.take-.2,1),hide:gone?sp('n2 c4 c5 c6 c7'):[],red:gone?(t>T.nh&&t<T.non?['n1']:[]):sp('n2 c4 c5 c6 c7'),off:off('n2 c4 c5 c6 c7',z*160,z*z*420,z*40,cutP[0]-PB.x,cutP[1]-PB.y)}));
 if(t>T.cuta-.1&&t<c+.6)h+=scis(cutP[0]+30,cutP[1]-130,p(t,T.cuta-.1,.3),t<c?26:4,1.1,-90);
 if(t>T.noamine)h+=O(1,cross(cutP[0]+190,cutP[1]-30,60,p(t,T.noamine,.4)));if(t>T.nh&&t<T.non)h+=circ(at(PB,'procaine','n1')[0]-26,at(PB,'procaine','n1')[1],92,p(t,T.nh,.5),'red')+TX(at(PB,'procaine','n1')[0]+10,at(PB,'procaine','n1')[1]+170,'not the tail',p(t,T.nh+1),'fr',50);
 if(t>T.non)h+=dg(1500,820,0,{s:1.8,o:gl})+TX(1500,950,'neutral',p(t,T.non+.2),'',54);if(t>T.top)h+=L('M300 960q40 -30 80 0t80 0t80 0t80 0t80 0t80 0',p(t,T.top,.7))+L('M420 905Q540 840 660 905Z',p(t,T.top+.6,.5),'red')+TX(850,975,'on the surface',p(t,T.top+1.2),'fr',50,'start');return h});
fx('pen','take',.9);fx('snap','cuta+.7');fx('fall','cuta+.8',.7);fx('pop','noamine');fx('pop','non');fx('pen','top',.6);
shot('teach-.1','car',t=>{if(t<T.two-.1)return TX(960,560,'amine',p(t,T.teach),'ax',150)+arrow(860,620,620,780,p(t,T.wsol,.5),'red',12)+arrow(1060,620,1300,780,p(t,T.wsol+1.6,.5),'',9)+drop(480,820,60,p(t,T.wsol,.3))+TX(560,940,'water solubility',p(t,T.wsol+.3),'fr',58)+TX(1380,860,'binding?',p(t,T.wsol+1.8),'',58)+(t>T.wsol+2.4?cross(1380,845,70,p(t,T.wsol+2.4,.4)):'');
 const c=(x,a,h1,l1,l2)=>card(x,560,780,330,p(t,a,.6))+TX(x,490,h1,p(t,a+.2),'ax',90)+TX(x,590,l1,p(t,a+.6),'',50)+TX(x,665,l2,p(t,a+.8),'fr',50);let h=c(510,T.two+1.4,'SLIDE 16','charged form','needed for binding')+c(1410,T.two+5.6,'SLIDE 17','benzocaine works','without the amine');const e=T.two+9;if(t>e)h+=TX(960,890,'Exam, benzocaine:',p(t,e),'',56)+TX(960,985,'water solubility, not binding',p(t,e+1.4),'fr',64);return h});
fx('pop','wsol');fx('snap','wsol+2.4');fx('pop','two+1.4');fx('pop','two+5.6');fx('hit','two+10.4');
shot('car','rule',t=>{const l=T.car+2.6,z=Math.max(0,t-l),dr=t>l?Math.min(1,z/3):0;let h=L('M60 850H1860',1,'gry',6);h+=ob('car',1000+dr*330,760,p(t,T.car,.9),1.4)+G(560-0*dr,760,obj.trailer(p(t,T.car+.6,.9)),1.4,-z*0+cl(z*2)*-10,1);if(t<l)h+=L('M770 846H840',p(t,T.car+1.2,.3),'red');if(t>T.kur)h+=TX(960,500,'bê + amine = without the amine',p(t,T.kur+.5),'fr',64);return h});
fx('pen','car',1.2);fx('snap','car+2.6');fx('swish','car+2.7',1.2);fx('pop','kur');
shot('rule','s16',t=>{const k=c=>p(t,T[c]-.1,.6);let h=ob('bottle',360,700,k('r1'),1.4)+(t>T.r1?hp(330,760,1,1.1)+hp(400,820,1,1.1)+hp(320,880,1,1.1):'')+TX(360,1020,'soluble',k('r1'),'fr',54);h+=G(960,740,L('M-90 -90H90V100H-90Z',k('r2')),1)+TX(960,755,'NaHCO<tspan font-size=".7em" dy=".2em">3</tspan>',k('r2'),'',44)+dg(1120,620,0,{s:1.4,o:k('r2')})+TX(960,1020,'neutral',k('r2'),'fr',54);h+=ob('car',1560,760,k('r3'),1)+TX(1560,1020,'no amine',k('r3'),'fr',54);return h});
fx('pop','r1');fx('pop','r2');fx('pop','r3');
rep('s16','s16b','enter-.3','bottle',[330,280,1330,780]);rep('s16b','s16c','acidi','bad',[560,280,1200,780]);rep('s16c','s17','bic+.6','h1-.3',[560,280,1340,780]);rep('s17','s17b','cuta-.3','teach-.2',[180,280,1560,760]);rep('s17b','end+2','wsol','two-.2',[300,380,1320,620]);
