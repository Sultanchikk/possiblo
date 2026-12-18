import {WebGLRenderer,Scene,PerspectiveCamera} from 'three'
import {setup} from './lance/film.mjs'
import {lens} from './lance/lens.mjs'
import {verifyMotion} from './lance/continuity.mjs'
import {FRAMES,FPS} from './lance/beats.mjs'
import {audit} from '../director/index.mjs'
const shots=[
 [72,'opponent','medium','Identify the opponent'],[132,'reach','medium','Locate the grip'],
 [255,'crush','insert','Show compression of the shaft'],[312,'brace','insert','Show the second grip'],
 [333,'match','insert','Match the crushed steel to the drawn wrists'],[422,'throw','action','Transfer weight into release'],[469,'wake','wide','Read the street response'],
 [515,'flight','action','Track the shaft'],[563,'eyes','portrait','Hold the expression'],
 [617,'impact','insert','Read contact at the star'],[648,'recoil','action','Follow the chest into glass'],
 [683,'reverse','wide','Show entry into the room'],[744,'desk','action','Show the second impact'],
 [864,'rest','reaction','Reveal the dent after the slide']
].map(([end,name,type,reason])=>({end,name,type,reason}))
export function build(canvas){
 const gl=new WebGLRenderer({canvas,preserveDrawingBuffer:true})
 const scene=new Scene(),camera=new PerspectiveCamera(),move=setup(scene,camera)
 const drawFrame=lens(gl,scene,camera,move)
 return {duration:FRAMES/FPS,fps:FPS,draw(t){drawFrame(Math.max(0,Math.min(FRAMES-1,Math.round(t*FPS))))},
 qa(){const body=verifyMotion(),report=audit(camera,shots,FRAMES,move)
 return {...report,body,pass:body.pass&&report.pass}}}
}
