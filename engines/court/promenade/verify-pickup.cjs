const fs=require('fs'),assert=require('node:assert/strict')
const pose=Function(fs.readFileSync('pickup.js','utf8')+';return pickupPose')()
let error=0,reach=0
for(let f=0;f<240;f++){
 const {hands,ball,close,roll}=pose(f)
 if(f<=115)assert.equal(Math.abs(roll),0)
 if(f<=115)assert.deepEqual(ball,[353,289])
 if(ball[1]<289)assert.equal(close,1)
 for(const {d,h,a,e,r,digits} of hands){
 const dx=h[0]-ball[0],dy=h[1]-ball[1]
 const localX=dx*Math.cos(roll)+dy*Math.sin(roll),localY=dy*Math.cos(roll)-dx*Math.sin(roll)
 if(f>=108)for(const {tip,curl} of digits){
 assert.equal(curl,1)
 const x=localX-d*tip[0],y=localY+tip[1]
 assert(Math.hypot(x,y)<30,'Fingertip outside ball at '+f)
 }
 reach=Math.max(reach,r)
 for(let p of [h,a])assert(Math.abs(Math.hypot(p[0]-e[0],p[1]-e[1])-57)<1e-6)
 if(f>=94)error=Math.max(error,Math.abs(localX-29*d),Math.abs(localY+2))
 }
}
assert(error<1e-7);console.log({frames:240,error,reach})
