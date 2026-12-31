const {chromium}=require('playwright-core');
const {spawn}=require('child_process'),path=require('path'),fs=require('fs');process.chdir(path.join(__dirname,'..'));
(async()=>{const [mode,n]=process.argv.slice(2);const br=await chromium.launch({executablePath:process.env.CHROME,args:['--allow-file-access-from-files']});
const pg=await br.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:mode==='sheet'?.42:1});let bad=0;pg.on('pageerror',e=>{bad++;console.log('ERR',e.message);});await pg.goto('file:///'+path.resolve('page.html').replace(/\\/g,'/')+'?n='+n);
const m=await pg.evaluate(()=>ready);fs.writeFileSync(`data/t${n.padStart(2,'0')}.meta.json`,JSON.stringify(m));
if(mode==='sheet'){ // every ~step seconds, tiled 4x5
 const step=+(process.argv[4]||2.5),a=+(process.argv[5]||0),b=Math.min(+(process.argv[6]||1e9),m.end);for(const f of fs.readdirSync('snap'))if(f.startsWith(`s${n}_`))fs.unlinkSync('snap/'+f);let i=0;for(let t=a+.5;t<b;t+=step){await pg.evaluate(async x=>{seek(x);const im=document.getElementById('im');if(im.src)await im.decode().catch(()=>{});let d=document.getElementById('tt')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'tt'}));d.style.cssText='position:absolute;left:8px;bottom:4px;font:34px ITB;color:#0a58ca';d.textContent=x.toFixed(1)+' '+(BTS.filter(b=>b[1]<=x).pop()||[''])[0];},t);await pg.screenshot({path:`snap/s${n}_${String(i++).padStart(3,'0')}.jpg`,type:'jpeg',quality:80});}
 console.log('dur',m.end,'shots',i,m.fake?'FAKE TIMES':'');}
else{const fps=30,a=+process.argv[4],b=process.argv[5]==='end'?Math.round(m.end*fps):+process.argv[5],ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-g','60','-pix_fmt','yuv420p',process.argv[6]],{stdio:['pipe','inherit','inherit']});
 let j=null,u=0;for(let f=a;f<b;f++){const ch=await pg.evaluate(async x=>{const r=seek(x);if(r){const im=document.getElementById('im');if(im.src&&!im.complete)await im.decode().catch(()=>{});}return r;},f/fps);if(ch||!j){j=await pg.screenshot({type:'jpeg',quality:92});u++;}if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('frames',b-a,'drawn',u);}
await br.close();if(bad)process.exit(1);})();
