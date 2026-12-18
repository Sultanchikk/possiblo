// Render a studio scene.
//  stills: node studio/render.cjs <scene> --stills <dir> t1 t2 ...      (seconds)
//  video : node studio/render.cjs <scene> --video <out.mp4> [--from s] [--to s] [--workers N]
//  qa    : node studio/render.cjs <scene> --qa
//  --gpu : use the real GPU (Mac); default is software GL (cloud). Without the cloud Chromium path Playwright's own browser is used.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync,spawnSync}=require('child_process')
const here=__dirname,args=process.argv.slice(2),name=args[0]
const opt=k=>{const i=args.indexOf(k);return i<0?null:args[i+1]}
execFileSync(process.execPath,[path.join(here,'build.mjs'),name],{stdio:'inherit'})
const exe=['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find(f=>fs.existsSync(f))
async function page(browser){
 const p=await browser.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',e=>{console.error('PAGE ERROR',e.message);process.exitCode=1})
 p.on('console',m=>{const t=m.text();if(m.type()==='error'||/^(QA|WARN|KEY_|CAM_|SOLID|PASS|FAIL)/.test(t))console.log(t)})
 await p.goto('file://'+path.join(here,'out',name+'.html'),{waitUntil:'load',timeout:600000})
 await p.waitForSelector('canvas[data-ready="1"]',{timeout:600000})
 return p
}
const grab=(p,t)=>p.evaluate(t=>{seek(t);return document.getElementById('view').toDataURL('image/png').split(',')[1]},t)
;(async()=>{
 const launch=()=>chromium.launch({executablePath:exe,args:args.includes('--gpu')?['--no-sandbox','--ignore-gpu-blocklist','--enable-gpu-rasterization']:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
 if(args[1]==='--qa'){const b=await launch();try{const p=await page(b);const r=await p.evaluate(()=>QA());console.log(JSON.stringify(r,null,1));if(r&&r.fail)process.exitCode=1}finally{await b.close()}return}
 if(args[1]==='--stills'){
  const dir=args[2];fs.mkdirSync(dir,{recursive:true});const b=await launch()
  try{const p=await page(b);for(const t of args.slice(3)){fs.writeFileSync(path.join(dir,name+'_'+(+t).toFixed(2)+'.png'),Buffer.from(await grab(p,+t),'base64'))}}finally{await b.close()}
  return
 }
 if(args[1]==='--video'){
  const out=args[2],probe=await launch();let info
  try{const p=await page(probe);info=await p.evaluate(()=>SCENE)}finally{await probe.close()}
  const fps=info.fps,from=+(opt('--from')||0),to=+(opt('--to')||info.duration),n=Math.round((to-from)*fps)
  const W=+(opt('--workers')||os.cpus().length),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'studio-'))
  const per=Math.ceil(n/W);let done=0
  await Promise.all(Array.from({length:W},async(_,w)=>{
   const a=w*per,bEnd=Math.min(n,a+per);if(a>=bEnd)return
   const b=await launch();try{const p=await page(b)
    for(let i=a;i<bEnd;i++){fs.writeFileSync(path.join(tmp,String(i).padStart(5,'0')+'.png'),Buffer.from(await grab(p,from+i/fps),'base64'));if(++done%30===0)process.stdout.write(`\r${done}/${n}`)}
   }finally{await b.close()}
  }))
  const r=spawnSync('ffmpeg',['-loglevel','error','-y','-framerate',String(fps),'-i',path.join(tmp,'%05d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium',out],{stdio:'inherit'})
  fs.rmSync(tmp,{recursive:true,force:true});console.log('\nvideo',out,n,'frames',r.status===0?'OK':'FFMPEG FAIL')
 }
})()
