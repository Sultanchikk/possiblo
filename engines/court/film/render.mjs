// node render.mjs <scene> --stills <dir> t1 t2 ...   |   node render.mjs <scene> --video out.mp4 [--from a --to b]
import {createRequire} from 'node:module'; const {chromium}=createRequire(import.meta.url)('playwright')
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {spawn} from 'node:child_process'
const root=path.resolve(import.meta.dirname,'../../..') // repo root, so scenes can include files anywhere in the repo
const base='engines/court/film/'
const [scene,...rest]=process.argv.slice(2)
const types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.wasm':'application/wasm','.png':'image/png','.jpg':'image/jpeg','.riv':'application/octet-stream','.json':'application/json'}
const server=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0])
 const f=path.join(root,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0)
const port=server.address().port
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
const page=await browser.newPage({viewport:{width:1920,height:1080}})
page.on('console',m=>{if((m.type()==='error'||m.type()==='warning')&&!/GL Driver Message/.test(m.text()))console.error('[page]',m.text())})
page.on('pageerror',e=>{console.error('[pageerror]',e.message);process.exit(1)})
await page.goto(`http://localhost:${port}/${base}index.html?scene=${scene}`)
await page.waitForFunction('window.ready===true',null,{timeout:120000})
const save=async(t,file)=>{const url=await page.evaluate(t=>Court.film.frame(t),t);fs.writeFileSync(file,Buffer.from(url.split(',')[1],'base64'))}
const arg=k=>{const i=rest.indexOf(k);return i<0?null:rest[i+1]}
if(rest[0]==='--stills'){const dir=rest[1];fs.mkdirSync(dir,{recursive:true})
 for(const t of rest.slice(2)){await save(+t,path.join(dir,`${scene}_${(+t).toFixed(2)}.jpg`))}}
else if(rest[0]==='--video'){const out=rest[1];const {duration,fps}=await page.evaluate(()=>({duration:Court.film.duration,fps:Court.film.fps}))
 const a=+(arg('--from')||0),b=+(arg('--to')||duration)
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-crf','16','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']})
 for(let i=Math.round(a*fps);i<Math.round(b*fps);i++){const url=await page.evaluate(t=>Court.film.frame(t),i/fps);ff.stdin.write(Buffer.from(url.split(',')[1],'base64'))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await browser.close();server.close()
