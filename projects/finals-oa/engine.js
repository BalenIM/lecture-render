const Q=new URLSearchParams(location.search),TN=+(Q.get('n')||1);let TOP=null;const REP={};
window.TOPIC=(i,title,b)=>{if(i===TN)TOP={i,title,b};for(const x of b)REP[x.id]=x;};
const ld=s=>new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.appendChild(e);});
const $=i=>document.getElementById(i);let BT=[];
window.ready=(async()=>{const id='t'+String(TN).padStart(2,'0');window.BLOCK=1;await ld('topics/'+id+'.js');try{await ld('data/'+id+'.js');}catch(e){window.DAT=null;}
 let i=0;if(!window.DAT){let t=2.6;const w=[];for(const b of TOP.b)for(const k of parse(b.text).tok){const d=.12+.055*k.say.length;w.push([t,t+d]);t+=d+(/[.!?]$/.test(k.say)?.5:/,$/.test(k.say)?.2:.02);}window.DAT={dur:t+1,lead:2.6,w,fake:1};}
 for(const b of TOP.b){const p=parse(b.text),o={...b,...p,W:p.tok.map((k,j)=>({...k,n:norm(k.say),a:DAT.w[i+j][0],z:DAT.w[i+j][1]}))};i+=p.tok.length;o.a=o.W[0].a;BT.push(o);}
 BT.forEach((b,j)=>{b.s=j?b.a-.18:DAT.lead-.35;b.e=BT[j+1]?BT[j+1].a-.18:DAT.dur;b.c=ctx(b);if(b.shows.length)mark(b);});
 const im=[...new Set(BT.flatMap(b=>b.shows.filter(s=>s.sl).map(s=>s.sl)))];await Promise.all(im.map(n=>new Promise(r=>{const x=new Image();x.onload=r;x.src=`slides/${n}.jpg`;x.decode&&x.decode().then(r,r);})));
 await document.fonts.load('50px ITB');await document.fonts.load('50px AXC');window.END=DAT.dur;window.BTS=BT.map(b=>[b.id,b.s,b.e]);
 return {end:END,beats:window.BTS,cues:cues(),fake:!!DAT.fake};})();
function ctx(b){const c={b:b.s,e:b.e,W:b.W};
 c.at=(w,n=1)=>{if(typeof w==='number')return b.a+w;const ks=norm(w);let m=0;for(const x of b.W)if(x.n===ks&&++m===n)return x.a;throw Error(b.id+': no word '+w+' '+n);};
 c.k=(w,d=.7,n=1,off=-.12)=>ease((c.t-c.at(w,n)-off)/d);c.l=(w,d=.7,n=1,off=-.12)=>cl((c.t-c.at(w,n)-off)/d);
 c.on=(w,n=1)=>c.t>=c.at(w,n)-.1;c.bt=(w1,n1,w2,n2)=>c.on(w1,n1)&&!c.on(w2,n2);c.s=(d=.7,off=0)=>ease((c.t-b.s-off)/d);return c;}
const flat=n=>window.SL[n];
function mark(b){let sl=null,pos={};const M=[];const si=i=>{let r=null;for(const s of b.shows)if(s.sl&&s.a<=i)r=s.sl;return r;};
 for(const g of b.segs){const n=si(g.a),ch=flat(n),s=ch.map(c=>c[0]).join('');const ws=[];for(let i=g.a;i<=g.b;i++)ws.push(norm(b.W[i].pr||''));const all=ws.join('');let at=s.indexOf(all,pos[n]||0);if(at<0)at=s.indexOf(all);if(at<0)throw Error(b.id+': not on slide '+n+': '+all);pos[n]=at+all.length;
  let q=at;for(let i=g.a;i<=g.b;i++){const l=ws[i-g.a].length;if(!l){if(M.length)M[M.length-1].z=b.W[i].z;continue;}const cs=ch.slice(q,q+l);q+=l;let run=[cs[0]];const runs=[run];for(let j=1;j<cs.length;j++){if(cs[j][2]-cs[j-1][2]>.012){run=[];runs.push(run);}run.push(cs[j]);}
   runs.forEach(r=>M.push({n,a:b.W[i].a,z:Math.max(b.W[i].z,b.W[i].a+.15),x0:r[0][1],x1:r[r.length-1][3],y0:Math.min(...r.map(c=>c[2])),y1:Math.max(...r.map(c=>c[4])),dk:r.filter(c=>c[5]).length*2>r.length,g}));}}
 M.forEach((m,i)=>{const q=M[i+1];if(q&&q.g===m.g&&Math.abs(q.y0-m.y0)<.008&&q.x0>m.x0)m.x1=Math.max(m.x1,q.x0-.0005);});b.M=M;}
function pic(b,t){const c=b.c;c.t=t;return b.draw?b.draw(c):'';}
function lastBig(b,t){let r=null;for(const g of b.bigs){const a=b.W[g.a]?.a??1e9;if(t>=a-.06)r={...g,t:a};}return r&&r.x!==null?r:null;}
let last='';
window.seek=t=>{const st=$('tb'),seed=1+Math.floor(t*5)%4;let h='',sub='',big='',solo=0,sl='',hl='',h2='',im='',vb='330 265 1260 805';
 if(t<DAT.lead-.35){const k=ease(t/.8),o=1-ease((t-DAT.lead+.75)/.4);h=G(960,560,1,X(0,-60,TOP.i,k,{ax:1,s:300,c:RED})+X(0,120,TOP.title,ease((t-.35)/.6),{ax:1,s:130})+P('M-420 175C-200 150 150 195 420 165',ease((t-.7)/.8),{w:14,c:RED}),0,o);}
 else{let b=BT[0];for(const x of BT)if(t>=x.s)b=x;
  if(b.shows.length){let n=null,re=null,ri=0,ra=0,rz=b.e;b.shows.forEach((s)=>{const a=(b.W[s.a]?.a??1e9)-.12;if(t>=a||(!n&&s.sl)){if(s.sl)n=s.sl;}});
   const rs=b.shows.filter(s=>s.re);rs.forEach((s,i)=>{const a=i?b.W[s.a].a-.15:b.s;if(t>=a){re=s.re;ra=a;rz=rs[i+1]?b.W[rs[i+1].a].a-.15:b.e;}});
   im=n;const first=!BT[BT.indexOf(b)-1]?.shows.length;const k=first?ease((t-b.s)/.6):1;sl=k;
   hl=b.M.map((m,i)=>{if(m.n!==n||t<m.a-.05)return'';const nx=b.M[i+1],d=nx&&nx.g===m.g?Math.max(.12,Math.min(.6,nx.a-m.a)):Math.max(.2,m.z-m.a),z=cl((t-m.a+.05)/d);const p=.004;return`<rect x="${f1((m.x0-p*.5)*1000)}" y="${f1((m.y0+.004)*1000)}" width="${f1((m.x1-m.x0+p)*1000*z)}" height="${f1((m.y1-m.y0-.004)*1000)}" fill="${m.dk?'#7d6700':'#FFE169'}"/>`;}).join('');
   if(re){const r=BT.find(x=>x.id===re);if(!r)throw Error('replay '+re);const q=cl((t-ra)/Math.max(.5,rz-ra-.3));const tt=mix(r.a+.1,r.e-.05,cl(q*1.0));h2=pic(r,tt);vb=r.wide?'70 60 1780 1020':'330 265 1260 805';}
  }else{h=pic(b,t);const g=lastBig(b,t);if(g)big=`<b style="--p:${f1(ease((t-g.t+.06)/.35)*100)}%;opacity:${f2(cl((t-g.t+.06)*10))};zoom:${f2(Math.min(1,(g.lab==='important'?23:34)/g.x.length))}">${g.x}${g.lab?`<i class="${g.lab}">${{trick:'memory\ntrick',basics:'basics',important:'IMPORTANT',story:'story'}[g.lab]||g.lab}</i>`:''}</b>`;
   const W=b.W;for(let i=0;i<W.length;i++)if(W[i].sub&&(i===0||W[i-1].sub!==W[i].sub)){let j=i;while(W[j+1]&&W[j+1].sub===W[i].sub)j++;
    // split into lines of up to ~11 words at punctuation
    let s=i;for(let q=i;q<=j;q++){const cut=q===j||(/[.!?]$/.test(W[q].say)&&q-s>1)||(/,$/.test(W[q].say)&&q-s>5)||q-s>=9&&j-q>2;if(cut){const e2=W[q+1]?Math.min(W[q].z+.7,W[q+1].a-.02):W[q].z+.5;if(t>=W[s].a-.03&&t<e2)sub=W.slice(s,q+1).map(x=>`<span style="opacity:${t>=x.a-.03?1:0}">${x.say}</span>`).join('');s=q+1;}}i=j;}
   solo=sub&&!big;}}
 const key=[seed,h,sub,big,solo,sl,hl,h2,im].join('|');if(key===last)return false;last=key;
 st.setAttribute('seed',seed);$('cam').innerHTML=h;$('sub').innerHTML=sub;$('sub').className=solo?'solo':'';$('big').innerHTML=big;
 $('slide').style.display=sl?'block':'none';$('pan').style.display=sl?'block':'none';if(sl){$('slide').style.transform=`translateX(${f1((1-sl)*-1400)}px)`;if($('im').dataset.n!=im){$('im').src=`slides/${im}.jpg`;$('im').dataset.n=im;}}
 $('hl').innerHTML=hl.replace(/<rect[^>]*#7d6700"\/>/g,'');$('hl2').innerHTML=hl.replace(/<rect[^>]*#FFE169"\/>/g,'');$('pan').setAttribute('viewBox',vb);$('cam2').innerHTML=h2;return true;};
function cues(){const r=[['title',.1]];BT.forEach((b,j)=>{const rev=b.shows.length;if(rev&&!BT[j-1]?.shows.length)r.push(['swish',b.s]);if(!rev)r.push(['pen',b.s+.1]);
  if(rev)b.segs.forEach(g=>r.push(['mark',b.W[g.a].a]));else b.bigs.forEach(g=>g.x!==null&&b.W[g.a]&&r.push([g.lab==='important'?'imp':'big',b.W[g.a].a]));
  for(const f of b.fx||[])r.push([f[1],b.c.at(f[0],f[2]||1)+(f[3]||0)]);});return r;}
