const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('node:fs')
global.Path2D=Path2D
require('./hero417.js')
fs.mkdirSync('sprites',{recursive:true})
for(let yaw=0;yaw<360;yaw+=45)for(let elevation of [0,48,-43]){
 const canvas=createCanvas(800,1024),c=canvas.getContext('2d')
 c.translate(400,554);c.scale(1.925,1.925)
 Hero417.draw(c,{yaw,elevation})
 fs.writeFileSync('sprites/417_'+yaw+'_'+elevation+'.png',canvas.toBuffer('image/png'))
}
