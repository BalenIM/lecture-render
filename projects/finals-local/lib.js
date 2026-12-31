// parse script -> tokens [{d:display,s:spoken,...}], events by token index
exports.parse=src=>{const W=[],E=[];const re=/\[([^\]]*)\]|<<|>>|\{([^|}]*)\|([^}]*)\}([.,:;!?]*)|\s+|[^\s\[\]{}<>]+/g;let m,read=false;
 while((m=re.exec(src))){const x=m[0];if(/^\s+$/.test(x)){if(/\n\s*\n/.test(x))E.push({i:W.length,k:'para'});else if(x.includes('\n'))E.push({i:W.length,k:'nl'});continue}
  if(x==='<<'){read=true;E.push({i:W.length,k:'read1'});continue}if(x==='>>'){read=false;const l=W[W.length-1];if(!/[.,:;!?]$/.test(l.s))l.s+=',';continue}
  if(m[1]!=null){const a=m[1],p=/^([BSHP])(?::([\s\S]*))?$/.exec(a);if(a==='+'||a==='-')E.push({i:W.length,k:'sub',v:a==='+'});else if(p&&(p[2]!=null||'BS'.includes(p[1])))E.push({i:W.length,k:p[1],v:p[2]||''});else E.push({i:W.length,k:'cue',v:a});continue}
  if(m[2]!=null){W.push({d:m[2]+m[4],s:m[3]+m[4],read});continue}
  W.push({d:x,s:x,read})}
 return{W,E}};
exports.spoken=src=>{const{W,E}=exports.parse(src);const br={};for(const e of E)if(e.k==='para'||e.k==='nl')br[e.i]=e.k==='para'||br[e.i]===2?2:1;let o='';W.forEach((w,i)=>{o+=(i?(br[i]?'\n\n':' '):'')+w.s});return o.replace(/ +([.,!?:;])/g,'$1')};
