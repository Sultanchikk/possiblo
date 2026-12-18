const {chromium}=require('playwright'),fs=require('fs')
fs.mkdirSync('output',{recursive:true})
;(async()=>{
let ch=(await import('@sparticuz/chromium')).default
let b=await chromium.launch({executablePath:await ch.executablePath(),args:[...ch.args,'--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage();p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto('file://'+process.cwd()+'/index.html');p.setDefaultTimeout(45000)
await p.waitForSelector('canvas[data-frame="0"]')
for(let i of process.argv[2]==='slice'?Array.from({length:+process.argv[4]-process.argv[3]},(_,k)=>+process.argv[3]+k):process.argv[2]?Array.from({length:684},(_,i)=>i):[12,26,28,36,59,65,85,102,136,153,182,204,232,236,246,266,278,285,291,302,305,330]){
await p.evaluate(i=>seek(i),i)
await p.waitForSelector('canvas[data-frame="'+i+'"]')
let d=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1])
fs.writeFileSync('output/'+i+'.jpg',Buffer.from(d,'base64'))
}
}finally{await b.close()}
})()
