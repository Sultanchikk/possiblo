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
 await page.route('**/__scene.html',async route=>{
 const resp=await route.fetch()
 const html=(await resp.text()).replace('const J=CK.pose(heroZ,t);',`
 const joints=CK.rigC(heroZ,t)
 for(const [side,foot] of [['L',fl],['R',fr]]){
  const requested=V3(-1.74+(side==='L'?.108:-.108),28-xxZ-foot.x,FD.ank+foot.z)
  const actual=joints['an'+side]
  window.results.push({t,side,error:actual.distanceTo(requested),ground:foot.z===0,world:actual.toArray()})
 }
 return;
 const J=CK.pose(heroZ,t);`)
 await route.fulfill({response:resp,body:html})
 })
 await page.goto('http://127.0.0.1:8415/__scene.html')
 await page.waitForFunction(()=>window.READY,null,{timeout:5000})
 const data=await page.evaluate(()=>{
  window.results=[]
  for(let i=0;i<180;i++)window.renderFrame(i/30)
  return window.results
 })
 assert.equal(data.length,360)
 let drift=0
 for(let i=2;i<data.length;i++){
  const a=data[i-2],b=data[i]
  if(a.ground&&b.ground)drift=Math.max(drift,Math.abs(a.world[1]-b.world[1]))
 }
 const maxError=Math.max(...data.map(d=>d.error))
 console.log({maxError,drift,peak:data.find(d=>d.error===maxError)})
 assert(maxError<.001&&drift<.001)
}finally{await browser?.close();server.kill()}
