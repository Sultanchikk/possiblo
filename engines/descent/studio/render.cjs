// Render a studio scene.
//  stills: node studio/render.cjs <scene> --stills <dir> t1 t2 ...      (seconds)
//  video : node studio/render.cjs <scene> --video <out.mp4> [--from s] [--to s] [--workers N]
//  qa    : node studio/render.cjs <scene> --qa
//  --gpu : use the real GPU (Mac); default is software GL (cloud). Without the cloud Chromium path Playwright's own browser is used.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync,spawnSync}=require('child_process')
const {check,measure,judge}=require('./director/quality.cjs')
const here=__dirname,args=process.argv.slice(2),name=args[0]
const opt=k=>{const i=args.indexOf(k);return i<0?null:args[i+1]}
if(!/^[a-zA-Z0-9_-]+$/.test(name||''))throw Error('Invalid scene name')
const baseline=path.join(here,'director','references',name+'.json')
const strict=args[1]==='--video'&&!args.includes('--draft')
let approved
async function review(p,info,save){
 const report=await p.evaluate(()=>QA())
 check(report,Math.round(info.fps*info.duration))
 const manifest=report.shots.map(({name,type,first,end,reason})=>({name,type,first,end,reason}))
 const dir=path.join(here,'out',name+'-review')
 if(save)fs.mkdirSync(dir,{recursive:true})
 else{
 if(!fs.existsSync(baseline))throw Error('No reference. Run --review and inspect the sheet before adding the reference.')
 approved=JSON.parse(fs.readFileSync(baseline,'utf8'))
 if(JSON.stringify(approved.shots)!==JSON.stringify(manifest)||approved.fps!==info.fps)throw Error('Shot list changed. Review the new edit.')
 }
 const samples={}
 let index=0
 for(const shot of manifest){
 for(const f of [shot.first,Math.floor((shot.first+shot.end)/2),shot.end-1]){
 await p.evaluate(t=>seek(t),f/info.fps)
 const m=await p.evaluate(measure),b=approved?.samples[f]
 if(!save&&!b)throw Error('Missing reference '+f)
 const fault=judge(m,b)
 if(fault)throw Error(shot.name+' frame '+f+' '+fault)
 samples[f]=m
 if(save){
 const jpg=await p.evaluate(()=>document.getElementById('view').toDataURL('image/jpeg',.96).split(',')[1])
 fs.writeFileSync(path.join(dir,String(index++).padStart(3,'0')+'.jpg'),Buffer.from(jpg,'base64'))
 }
 }
 }
 if(save){
 fs.writeFileSync(path.join(dir,'reference.json'),JSON.stringify({fps:info.fps,shots:manifest,samples}))
 fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify(report,null,2))
 execFileSync('ffmpeg',['-v','error','-y','-i',path.join(dir,'%03d.jpg'),'-vf','scale=480:270,tile=3x'+manifest.length+':padding=3:margin=3:color=0x111622','-frames:v','1','-q:v','2',path.join(dir,'board.jpg')])
 console.log('Review',dir)
 }
 console.log('PASS',report.frames,'frames,',manifest.length,'shots')
}
execFileSync(process.execPath,[path.join(here,'build.mjs'),name],{stdio:'inherit'})
const exe=process.env.CHROME||['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find(f=>fs.existsSync(f))
async function page(browser){
 const p=await browser.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',e=>{p.close().catch(()=>{});console.error('PAGE ERROR',e.message);process.exitCode=1})
 p.on('console',m=>{const t=m.text();if(m.type()==='error'||/^(QA|WARN|KEY_|CAM_|SOLID|PASS|FAIL)/.test(t))console.log(t)})
 await p.goto('file://'+path.join(here,'out',name+'.html'),{waitUntil:'load',timeout:600000})
 await p.waitForSelector('canvas[data-ready="1"]',{timeout:600000})
 return p
}
const grab=(p,t)=>p.evaluate(t=>{seek(t);return document.getElementById('view').toDataURL('image/png').split(',')[1]},t)
;(async()=>{
 const launch=()=>chromium.launch({executablePath:exe,args:args.includes('--gpu')?['--no-sandbox','--ignore-gpu-blocklist','--enable-gpu-rasterization']:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
 if(args[1]==='--review'){const b=await launch();try{const p=await page(b);await review(p,await p.evaluate(()=>SCENE),true)}finally{await b.close()}return}
 if(args[1]==='--qa'){const b=await launch();try{const p=await page(b);const r=await p.evaluate(()=>QA());console.log(JSON.stringify(r,null,1));check(r)}finally{await b.close()}return}
 if(args[1]==='--stills'){
  const dir=args[2];fs.mkdirSync(dir,{recursive:true});const b=await launch()
  try{const p=await page(b);for(const t of args.slice(3)){fs.writeFileSync(path.join(dir,name+'_'+(+t).toFixed(2)+'.png'),Buffer.from(await grab(p,+t),'base64'))}}finally{await b.close()}
  return
 }
 if(args[1]==='--video'){
  const out=args[2],probe=await launch();let info
  try{const p=await page(probe);info=await p.evaluate(()=>SCENE);if(strict)await review(p,info,false)}finally{await probe.close()}
  const fps=info.fps,from=+(opt('--from')||0),to=+(opt('--to')||info.duration),n=Math.round((to-from)*fps)
  if(!Number.isFinite(n)||n<1||from<0||to>info.duration)throw Error('Invalid render range')
  const W=+(opt('--workers')||Math.min(3,os.cpus().length)),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'studio-'))
  const per=Math.ceil(n/W);let done=0
  if(!Number.isInteger(W)||W<1)throw Error("Invalid worker count")
  try{await Promise.all(Array.from({length:W},async(_,w)=>{
   const a=w*per,bEnd=Math.min(n,a+per);if(a>=bEnd)return
   const b=await launch();try{const p=await page(b)
    for(let i=a;i<bEnd;i++){const png=await grab(p,from+i/fps)
    if(strict){
     const f=Math.round(from*fps)+i,metrics=await p.evaluate(measure)
     const reason=judge(metrics,approved.samples[f])
     if(reason)throw Error('Frame '+f+' '+reason)
    }
    fs.writeFileSync(path.join(tmp,String(i).padStart(5,'0')+'.png'),Buffer.from(png,'base64'));if(++done%30===0)process.stdout.write(`\r${done}/${n}`)}
   }finally{await b.close()}
  }))
  const r=spawnSync('ffmpeg',['-loglevel','error','-y','-framerate',String(fps),'-i',path.join(tmp,'%05d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium',out],{stdio:'inherit'})
  if(r.status!==0)throw Error('Encoder failed');console.log('\nvideo',out,n,'frames',r.status===0?'OK':'FFMPEG FAIL')
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
