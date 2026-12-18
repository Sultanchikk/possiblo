import {motion,FRAMES,FPS,WALL,FLOOR,beat,sec} from './beats.mjs'
import {throwRig,reachRig} from './rig.mjs'
export function verifyMotion(){
 let miss=0,step=0,below=0,crossings=0,prev=motion(sec.hit),errors=[]
 for(let f=72;f<563;f++){
 if(f>=132&&f<312)continue
 const p=f<132?reachRig(f/FPS):throwRig(f/FPS)
 miss=Math.max(miss,p.R.miss,p.L.miss,...(p.legs||[]).map(k=>k.miss))
 }
 for(let f=beat.hit;f<FRAMES;f++){
 const p=motion(f/FPS)
 if(!Number.isFinite(p.x+p.y+p.z+p.roll))errors.push('Non-finite pose at '+f)
 if(prev.x>WALL&&p.x<=WALL)crossings++
 step=Math.max(step,p.at.distanceTo(prev.at))
 below=Math.max(below,FLOOR+.205-p.y)
 prev=p
 }
 const dist=WALL-prev.x
 if(miss>1e-6)errors.push('Unreachable joint')
 if(crossings!==1||dist<8)errors.push('Facade crossing failed')
 if(step>.29)errors.push('Chest jumps between frames')
 if(below>0)errors.push('Chest proxy crosses floor')
 if(Math.abs(motion(sec.desk).x+42.86)>.02)errors.push('Missed workstation')
 if(Math.abs(motion(sec.glass).x-WALL)>.36)errors.push('Glass impact desynchronized')
 if(motion(sec.land).at.distanceTo(prev.at)<2.4)errors.push('Missing skid')
 return {pass:!errors.length,errors,maxJointMiss:miss,wallCrossings:crossings,finalDepth:dist,maxStep:step,floorOverlap:below}
}
