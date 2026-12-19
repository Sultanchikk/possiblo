const fs=require('fs'),assert=require('node:assert/strict')
const step=Function(fs.readFileSync('rig.js','utf8')+';return stepFoot')()
let maxSlip=0
for(const [period,scale] of [[1.38,1.3],[1.42,1.07]])for(const d of [-1,1])for(const yaw of [-1,1]){
 let last
 for(let n=0;n<16000;n++){
 const t=n/1000,foot=step(2*Math.PI*t/period,d,yaw)
 if(foot.lift>1e-8){last=null;continue}
 const x=(156*yaw*t/period+foot.x)*scale
 if(last!=null)maxSlip=Math.max(maxSlip,Math.abs(x-last))
 assert(Math.abs(foot.y-122)<1e-8);last=x
 }}
assert(maxSlip<1e-7);console.log({maxSlip})
