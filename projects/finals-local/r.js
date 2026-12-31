// node r.js snap t1 1.5,3,..      -> snap/t1_*.jpg      node r.js info t1      node r.js mp4 t1 <from> <to> <out>  (frames)
const {chromium}=require('playwright-core');const {spawn}=require('child_process');const path=require('path'),fs=require('fs');
(async()=>{const[,,mode,t,a,b,out]=process.argv;const br=await chromium.launch({executablePath:process.env.CHROME});
const pg=await br.newPage({viewport:{width:1920,height:1080}});let bad=0;pg.on('pageerror',e=>{bad++;console.log('ERR',e.message,(e.stack||'').split('\n')[1])});await pg.goto('file:///'+path.resolve('page.html').replace(/\\/g,'/')+'?t='+t);await pg.evaluate(()=>document.fonts.ready);
const slides=await pg.evaluate(async()=>{prep();await Promise.all([...new Set(DATA.slides.map(s=>s[2]))].map(n=>{const i=new Image();i.src='slides/'+n+'.png';return i.decode()}));return DATA.slides.length});
const go=async x=>{const c=await pg.evaluate(async x=>{const r=seek(x);const i=document.getElementById('si');if(i.getAttribute('src')&&!i.complete)await i.decode();return r},x);return c};
if(mode==='info'){fs.writeFileSync(`topics/${t}.fx.json`,JSON.stringify(await pg.evaluate(()=>({END,FX}))));console.log(JSON.stringify(await pg.evaluate(()=>({END,T}))))}
if(mode==='snap')for(const x of a.split(',')){await go(+x);await pg.screenshot({path:`snap/${t}_${(+x).toFixed(1).padStart(5,'0')}.jpg`,type:'jpeg',quality:70})}
if(mode==='mp4'){const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30','-threads','2',out],{stdio:['pipe','inherit','inherit']});let j=null,n=0;const t0=Date.now();
 for(let f=+a;f<+b;f++){const sl=f%2&&f>+a&&await pg.evaluate(x=>!!DATA.slides.find(s=>x>=s[0]+.7&&x<s[1]-.1),f/30);if(!sl&&await go(f/30)||!j){j=await pg.screenshot({type:'jpeg',quality:92});n++}if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(out,b-a,'frames,',n,'drawn,',((Date.now()-t0)/1000).toFixed(0)+'s')}
await br.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
