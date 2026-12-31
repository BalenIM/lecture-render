// node render.js t1 t2 ..  local render: 2 at a time, ~20 s pieces, finished pieces are kept (out/<t>/NN.mp4). Then join + sound -> out/<t>.mp4
const fs=require('fs'),{spawn,spawnSync}=require('child_process');const P=+process.env.P||2;
// wait while the Osteoarthritis session is rendering (tools/r.js video)
const busy=()=>spawnSync('powershell',['-NoProfile','-c',"@(Get-CimInstance Win32_Process -Filter \"name='node.exe'\" | ? {$_.CommandLine -like '*tools/r.js video*'}).Count"],{encoding:'utf8'}).stdout.trim()!=='0';
const free=async()=>{while(!process.env.NOWAIT&&busy())await new Promise(r=>setTimeout(r,20000))};
(async()=>{for(const t of process.argv.slice(2)){const t0=Date.now(),D=eval(fs.readFileSync(`topics/${t}.data.js`,'utf8')+';DATA');const N=Math.round(D.END*30),k=Math.max(1,Math.round(N/600)),d=`out/${t}`;fs.mkdirSync(d,{recursive:true});
 const Q=[];for(let i=0;i<k;i++)Q.push([Math.round(N*i/k),Math.round(N*(i+1)/k),`${d}/${String(i).padStart(2,'0')}.mp4`]);const L=Q.map(q=>q[2]);let bad=0;
 const run=async()=>{let q;while(q=Q.shift()){if(fs.existsSync(q[2]))continue;await free();const tmp=q[2].replace('.mp4','.tmp.mp4');const c=await new Promise(r=>spawn('node',['r.js','mp4',t,q[0],q[1],tmp],{stdio:'inherit'}).on('close',r));if(c){bad++;console.log('FAILED',q[2])}else fs.renameSync(tmp,q[2])}};
 await Promise.all([...Array(P)].map(run));if(bad){console.log(t,'stopped,',bad,'bad');process.exit(1)}
 fs.writeFileSync(`${d}/list.txt`,L.map(x=>`file '${x.split('/').pop()}'`).join('\n'));
 const r=spawnSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',`${d}/list.txt`,'-i',`out/${t}.wav`,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',`out/${t}.mp4`],{stdio:'inherit'});
 console.log('DONE',t,r.status,N,'frames',((Date.now()-t0)/60000).toFixed(1)+' min')}})();
