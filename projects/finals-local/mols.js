// structures are checked against the slide SMILES by molcheck.py
// molecules drawn atom by atom, unit bond = 1, y up. walk(from,angle,id,label)
const MOL={};
function mk(name,f){const A={},B=[],O=[];const m={A,B,
 at(id,x,y,l=''){A[id]={x,y,l};O.push(id);return m},
 w(fr,ang,id,l='',o=1,len=1){const a=A[fr],r=ang*Math.PI/180;A[id]={x:a.x+Math.cos(r)*len,y:a.y+Math.sin(r)*len,l};B.push([fr,id,o]);return m},
 b(a,b,o=1){B.push([a,b,o]);return m},
 ring(p,cx,cy,rot=0){for(let i=0;i<6;i++)A[p+i]={x:cx+Math.cos((rot+i*60)*Math.PI/180),y:cy+Math.sin((rot+i*60)*Math.PI/180),l:''};for(let i=0;i<6;i++)B.push([p+i,p+(i+1)%6,i%2?2:1,'r',cx,cy]);return m}};
 f(m);MOL[name]=m}
// ring r: attach r0 at 30 deg (r1=90, r2=150, r3=210 para, r4=270, r5=330)
const pro=(m,o={})=>{m.ring('r',0,0,30);if(o.nh2!==0)m.w('r3',210,'n1','H2N');m.w('r0',30,'c1').w('c1',90,'o1','O',2);if(!o.stop){m.w('c1',-30,'o2',o.acid?'OH':'O');if(!o.acid){m.w('o2',30,'c2').w('c2',-30,'c3');if(!o.benzo){m.w('c3',30,'n2',o.plus?'N+':'N').w('n2',90,'c4').w('c4',30,'c5').w('n2',-30,'c6').w('c6',30,'c7');if(o.plus)m.w('n2',35,'hp','H',1,.95)}}}};
mk('procaine',m=>pro(m));mk('procaine0',m=>pro(m,{nh2:0}));mk('chloroprocaine',m=>{pro(m);m.w('r1',90,'cl','Cl')});
mk('benzocaine',m=>pro(m,{benzo:1}));mk('paba',m=>pro(m,{acid:1}));
mk('deae',m=>m.at('o2',0,0,'HO').w('o2',30,'c2').w('c2',-30,'c3').w('c3',30,'n2','N').w('n2',90,'c4').w('c4',30,'c5').w('n2',-30,'c6').w('c6',30,'c7'));
mk('sulfonamide',m=>m.ring('r',0,0,30).w('r3',210,'n1','H2N').w('r0',30,'s1','S').w('s1',120,'oa','O',2).w('s1',-60,'ob','O',2).w('s1',30,'n2','N').w('n2',90,'x','X').w('n2',-30,'rr','R'));
// anilide family: r0 at 0 deg, ortho r1 (60) and r5 (300)
const ani=(m,o={})=>{m.ring('r',0,0,0);if(o.me!==0)m.w('r1',60,'m1','CH3');if(o.me!==0&&o.me!==1)m.w('r5',-60,'m2','CH3');m.w('r0',0,'n1','NH',1,1.12).w('n1',30,'c1','',1,1.1).w('c1',90,'o1','O',2).w('c1',-30,'c2')};
const net=(m,p='')=>m.w('c2',30,'n2','N').w('n2',60,'c4').w('c4',0,'c5').w('n2',-60,'c6').w('c6',0,'c7');
mk('lidocaine',m=>{ani(m);net(m)});mk('lidocaine0',m=>{ani(m,{me:0});net(m)});
mk('etidocaine',m=>{ani(m);m.w('c2',-90,'e1').w('e1',-30,'e2');m.w('c2',30,'n2','N').w('n2',90,'c4').w('c4',30,'c5').w('n2',-30,'c6').w('c6',30,'c7').w('c7',-30,'c8')});
mk('prilocaine',m=>{ani(m,{me:1});m.w('c2',-90,'e1').w('c2',30,'n2','NH',1,1.1).w('n2',-30,'c6').w('c6',30,'c7').w('c7',-30,'c8')});
mk('toluidine',m=>{m.ring('r',0,0,0).w('r1',60,'m1','CH3').w('r0',0,'n1','NH2',1,1.15)});mk('xylidine',m=>{m.ring('r',0,0,0).w('r1',60,'m1','CH3').w('r5',-60,'m2','CH3').w('r0',0,'n1','NH2',1,1.15)});
// piperidine: c2 carries C=O and N; tail on N drawn up-right
const pip=(m,n)=>{ani(m);const c=m.A.c2;const cx=c.x,cy=c.y-1;const v=[[cx,cy+1],[cx+.866,cy+.5],[cx+.866,cy-.5],[cx,cy-1],[cx-.866,cy-.5],[cx-.866,cy+.5]];['','n2','p2','p3','p4','p5'].forEach((k,i)=>{if(i)m.A[k]={x:v[i][0],y:v[i][1],l:i===1?'N':''}});m.b('c2','n2').b('n2','p2').b('p2','p3').b('p3','p4').b('p4','p5').b('p5','c2');let p='n2';for(let i=1;i<=n;i++){m.w(p,i%2?30:-30,'t'+i,n===1?'CH3':'',1,n===1?1.25:1);p='t'+i}};
mk('mepivacaine',m=>pip(m,1));mk('ropivacaine',m=>pip(m,3));mk('bupivacaine',m=>pip(m,4));
// articaine: 5-ring
mk('articaine',m=>{const P=[['s',90],['a2',18],['a3',-54],['a4',-126],['a5',162]];for(const[k,g]of P)m.A[k]={x:.86*Math.cos(g*Math.PI/180),y:.86*Math.sin(g*Math.PI/180),l:k==='s'?'S':''};m.B.push(['s','a2',1],['a2','a3',2,'r',0,0],['a3','a4',1],['a4','a5',2,'r',0,0],['a5','s',1]);
 m.w('a4',-126,'m1','CH3').w('a2',18,'e1').w('e1',78,'e2','O',2).w('e1',-42,'e3','O').w('e3',18,'e4','CH3',1,1.2).w('a3',-54,'n1','NH',1,1.1).w('n1',-114,'c1','',1,1.05).w('c1',186,'o1','O',2).w('c1',-54,'c2').w('c2',-114,'c3').w('c2',6,'n2','NH',1,1.1).w('n2',-54,'t1').w('t1',6,'t2').w('t2',-54,'t3')});
if(typeof module!=='undefined')module.exports=MOL;
