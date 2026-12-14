import {spawn} from 'node:child_process'
import {chromium} from 'playwright-core'
import bundled from '@sparticuz/chromium'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const server=spawn(process.execPath,['render3d.mjs','zero','--view'])
let browser
try{
 await once(server.stdout,'data')
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH || (process.platform==='linux'?await bundled.executablePath():undefined),...(process.platform==='darwin'&&!process.env.CHROME_PATH?{channel:'chrome'}:{}),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 const page=await browser.newPage()
 await page.goto('http://127.0.0.1:8415/__scene.html')
 await page.waitForFunction(()=>window.READY,null,{timeout:5000})
 const data=await page.evaluate(()=>{
  window.inspectMotion=window.kiritoProbe
  window.results=[]
  for(let i=0;i<Math.round(window.DUR*30);i++)window.renderFrame(i/30)
  return window.results
 })
 assert.equal(data.length,2*await page.evaluate(()=>Math.round(window.DUR*30)))
 let drift=0
 for(let i=2;i<data.length;i++){
  const a=data[i-2],b=data[i]
  if(a.ground&&b.ground)drift=Math.max(drift,Math.hypot(...a.world.map((x,j)=>x-b.world[j])))
 }
 const failures=[]
 for(const [key,limit] of Object.entries({hand:0,forearm:0,elbow:155,knee:160,error:.001,reach:.005})){
  const bad=data.filter(d=>!Number.isFinite(d[key])||d[key]>limit)
  const peak=data.reduce((a,b)=>a[key]>b[key]?a:b)
  console.log(key,peak[key].toFixed(4),peak.side,Math.round(peak.t*30),bad.length)
  if(bad.length)failures.push(key)
 }
 console.log('drift',drift)
 assert(drift<.001)
 assert.deepEqual(failures,[])
}finally{await browser?.close();server.kill()}
