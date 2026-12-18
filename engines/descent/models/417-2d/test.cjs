const {createCanvas,Path2D}=require('@napi-rs/canvas')
const assert=require('node:assert/strict')
global.Path2D=Path2D
require('./hero417.js')
const c=createCanvas(240,300).getContext('2d')
let count=0
for(const pose of ['idle','stride','fall'])for(const elevation of [-65,-35,0,35,65])for(let yaw=-180;yaw<180;yaw+=10){
 c.resetTransform();c.clearRect(0,0,240,300);c.translate(120,162);c.scale(.54,.54)
 Hero417.draw(c,{yaw,elevation,pose,phase:yaw/90})
 const data=c.getImageData(0,0,240,300).data
 let pixels=0
 for(let j=3;j<data.length;j+=4)if(data[j]){
  const k=(j-3)/4
  assert(k>239&&k<240*299&&k%240>0&&k%240<239,'clipped '+[pose,elevation,yaw])
  pixels++
 }
 assert(pixels>1200);count++
}
console.log(count,'views OK')
