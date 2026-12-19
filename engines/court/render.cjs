const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),src=fs.readFileSync('court.js','utf8')
fs.mkdirSync("frames",{recursive:true})
const canvas=createCanvas(1280,720),draw=Function(src+';return Court')()(canvas,createCanvas),qa=[]
const frames=process.argv.slice(2).map(Number)
for(let i of frames.length?frames:Array.from({length:302},(_,i)=>i)){
qa.push(...draw(i));fs.writeFileSync('frames/'+i+'.jpg',canvas.toBuffer('image/jpeg',95))
}
console.log(qa.sort((a,b)=>b[5]-a[5]).slice(0,4));fs.writeFileSync('contacts.json',JSON.stringify(qa))
