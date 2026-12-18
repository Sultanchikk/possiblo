const {chromium}=require('playwright'),fs=require('fs')
fs.mkdirSync('output',{recursive:true})
;(async()=>{
let ch=(await import('@sparticuz/chromium')).default
let b=await chromium.launch({executablePath:await ch.executablePath(),args:[...ch.args,'--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage();p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto('file://'+process.cwd()+'/Descent-Final.html');p.setDefaultTimeout(45000)
await p.waitForSelector('canvas[data-frame="0"]')
for(let i of [0,54,126,148,174,192,302,406,410,474,522,683]){
 await p.evaluate(i=>seek(i),i)
 await p.waitForSelector('canvas[data-frame="'+i+'"]')
 let d=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1])
 fs.writeFileSync('offline'+i+'.jpg',Buffer.from(d,'base64'))
}
await p.locator('#prev').click()
await p.waitForSelector('canvas[data-frame="682"]')
await p.locator('#next').click()
await p.waitForSelector('canvas[data-frame="683"]')
await p.getByText('Удар 2',{exact:true}).click()
await p.waitForSelector('canvas[data-frame="126"]')
await p.evaluate(()=>seek(302))
await p.waitForSelector('canvas[data-frame="302"]')
for(const angle of [-15,15]){
 let data=await p.evaluate(a=>{
 const slider=document.getElementById('orbit')
 slider.value=a
 slider.dispatchEvent(new Event('input'))
 return document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]
 },angle)
 fs.writeFileSync('orbit'+angle+'.jpg',Buffer.from(data,'base64'))
}
}finally{await b.close()}
})()
