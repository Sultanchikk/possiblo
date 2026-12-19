const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas')
const src=['rig.js','street.js','pickup.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
const canvas=createCanvas(1280,720),draw=Function(src+';return Pickup')()(canvas,createCanvas)
fs.mkdirSync('pickframes',{recursive:true})
for(let i of process.argv.length>2?process.argv.slice(2).map(Number):Array.from({length:240},(_,i)=>i)){
 draw(i);fs.writeFileSync('pickframes/'+i+'.jpg',canvas.toBuffer('image/jpeg',95))
}
