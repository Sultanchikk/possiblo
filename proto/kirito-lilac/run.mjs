import {spawnSync} from 'node:child_process'
process.env.STYLE='E'
function run(binary,args){
 const r=spawnSync(binary,args,{stdio:'inherit'})
 if(r.error) throw r.error
 if(r.status!==0)process.exit(r.status??1)
}
if(process.argv.includes('--view'))run(process.execPath,['render3d.mjs','zero','--view'])
else{
run(process.execPath,['render3d.mjs','zero','lilac-silent.mp4'])
run('ffmpeg',['-y','-i','lilac-silent.mp4','-i','corridor.wav','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','LilacLight.mp4'])
}
