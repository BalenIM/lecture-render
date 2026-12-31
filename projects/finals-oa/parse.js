// markup: {sub} *big* *spoken=SHOWN^trick* | ends big, <printed say~print> slide text, @beat replay, #n slide
(function(r){r.norm=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');
r.parse=function(txt){const out=[],bigs=[],segs=[],shows=[];let sub=0,rd=0,big=null,seg=null,subid=0;
 const re=/\s+|([{}|<>])|(\*)|([^\s{}|<>*]+)/g;let m;const src=txt;let i=0;
 while((m=re.exec(src))){ if(m[1]){const c=m[1];if(c==='{'){sub=1;subid++;}else if(c==='}')sub=0;else if(c==='<'){rd=1;seg={a:out.length,b:0};}else if(c==='>'){rd=0;seg.b=out.length-1;segs.push(seg);}else if(c==='|'){bigs.push({a:out.length,x:null});}
  }else if(m[2]){const j=src.indexOf('*',m.index+1);let body=src.slice(m.index+1,j),lab='',x=null;const q=body.match(/\^(\w+)$/);if(q){lab=q[1];body=body.slice(0,-q[0].length);}const eq=body.indexOf('=');if(eq>=0){x=body.slice(eq+1);body=body.slice(0,eq);}
   bigs.push({a:out.length,x:(x===null?body.replace(/[.,!?;:]+$/,''):x),lab});for(const w of body.trim().split(/\s+/))out.push({say:w,sub:0,rd:0});re.lastIndex=j+1;
  }else if(m[3]){let w=m[3];if(/^[.,!?;:]+$/.test(w)&&out.length){out[out.length-1].say+=w;continue;}
   if(w[0]==='@'){shows.push({a:out.length,re:w.slice(1)});continue;}if(w[0]==='#'){shows.push({a:out.length,sl:+w.slice(1)});continue;}
   let pr=null;const q=w.split('~');if(q.length>1){pr=q[1];w=q[0];}
   const parts=w.split('_');parts.forEach((v,n)=>out.push({say:v,sub:sub?subid:0,rd,pr:rd?(pr!==null?(n===0?pr:''):v):null}));
  }}
 return{tok:out,bigs,segs,shows};};
r.speech=b=>r.parse(b.text).tok.map(x=>x.say).join(' ');
})(typeof window!=='undefined'?window:module.exports);
