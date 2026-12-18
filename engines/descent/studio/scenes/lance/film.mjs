import {wake} from './wake.mjs'
import {practicals} from './finish.mjs'
import {motion,aim,sec,FLOOR} from './beats.mjs'
import {fracture} from './fracture.mjs'
import {atrium} from './atrium.mjs'
import {cloud,powder} from './pyro.mjs'
import {T,V,group,mesh,ball,light,box,ease,PI,cos,sin,max,min,exp} from './mesh.mjs'
import {city} from './city.mjs'
import {guardian} from './guard.mjs'
import {lance,handShot,offset,tipLength} from './grip.mjs'
import {wide,solid,unit,world} from './hero.mjs'
import {throwRig,release} from './rig.mjs'
import {effects} from './effects.mjs'
export function setup(scene,cam){
 const road=city(scene),guard=guardian(scene),hands=handShot(scene),pipe=lance(scene),flat=wide(scene),hero=solid(scene),fx=effects(scene)
 const shadow=ball(scene,new T.MeshBasicMaterial({color:'#090a1c',transparent:true,opacity:.64}),0,.018,0,.71,.014,.22)
 const axis=V(-1,.102,0).normalize(),zero=world(throwRig(release).target)
 const wood=powder(scene,391,V(-42.84,FLOOR,.35),2.2,'#dfb08a'),skid=powder(scene,877,V(-44.64,FLOOR,.5),2.77,'#aeb6c9')
 const slip=wake(scene),fixtures=practicals(scene),pane=fracture(scene),room=atrium(scene),dust=[47,213,451,78,19,51].map(v=>cloud(scene,v))
 const floorShade=ball(scene,new T.MeshBasicMaterial({color:'#040616',transparent:true,opacity:.6}),-45,FLOOR+.018,0,1,.009,.4)
 function camera(eye,target,fov,roll=0){
 cam.position.set(...eye);cam.up.set(0,1,0);cam.lookAt(...target);cam.rotateZ(roll);cam.fov=fov;cam.aspect=16/9;cam.near=.015;cam.far=220;cam.updateProjectionMatrix()
 }
 return i=>{
 let t=i/60,pre=t<1.2,reach=t>=1.2&&t<2.2,grip=t>=2.2&&t<5.2,wind=t>=5.2&&t<7.02,face=t>=8.57&&t<9.37
 road(t);guard.root.visible=pre||t>=7.81&&!face
 hero.root.visible=face;hands.root.visible=grip;pipe.update(t);pipe.visible=!pre&&!face&&t<11.25
 flat.sprite.visible=reach||wind;shadow.visible=flat.sprite.visible||face
 if(flat.sprite.visible)flat.update(t)
 const m=motion(t),{x:gx,y:gy,z:gz,roll,defend:d,recoil}=m
 guard.root.position.set(gx-.47*sin(roll),gy+.47*cos(roll),gz)
 guard.root.rotation.set(0,PI/2,roll,'ZYX')
 guard.update(t,d,recoil)
 pane(t);room(t);fixtures(t);slip(t)
 wood(t-sec.desk);skid(t-sec.land)
 floorShade.visible=t>sec.through
 floorShade.position.set(gx,FLOOR+.022,gz)
 floorShade.material.opacity=.67-.51*ease(gy,2.83,4.49)
 dust[0](t>=8.57?-1:t-6.76,zero,.45,1,.66)
 dust[1](t-sec.hit,aim(sec.hit),.68,1,.34)
 dust[2](t-sec.glass,V(-37.4,4.54,0),1.54,-1,.79)
 dust[3](t-sec.desk,V(-42.85,3.27,.32),.93,-1,.51)
 dust[4](t-sec.land,V(-44.69,2.64,.32),.92,-1,.36*(1-ease(t,12.5,14.22)))
 dust[5](t>=8.57?-1:t-7.257,V(-10,.06,.18),.97,-1,.67)
 let hit=-1,origin=V(),k=1
 if(pre){
 const u=ease(t,0,1.2)
 camera([-30.38-u*.71,4.2+.16*u,1.52-u*.62],[-33,4.8+.06*u,0],30-3*u,-.045+.075*u)
 }else if(reach){
 const u=ease(t,1.2,2.2);pipe.position.copy(world([489,378]));pipe.position.z=-.048
 pipe.rotation.z=.035
 camera([-.64+.7*u,.79+.29*u,3.48-.96*u],[-.26,1.06+.25*u,0],37-.9*u,.045)
 hit=1.82;origin=world([489,378]);k=.24
 }else if(grip){
 let dual=t>=4.25,u=ease(t,2.2,4.25),v=ease(t,4.25,5.2)
 hit=dual?4.77:t>3.36?3.55:2.55
 let shake=t<hit?0:.018*exp(-(t-hit)*17)*sin((t-hit)*145)
 hands.root.position.set(-.9,1.16,0);hands.update(t);pipe.position.copy(hands.root.position);pipe.rotation.copy(hands.root.rotation)
 if(!dual)camera([-.96+u*.147+shake,1.16+.05*u, .594-.045*u],[-.833,1.16+shake+.83*offset*ease(t,3.97,4.29),0],31,-.012)
 else camera([-.68-.29*v,1.24+shake, .78-.046*v],[-.85,1.16+shake,0],32,.02*v)
 origin=V(-.918,1.16+(dual?0:t<3.4?.056:-.056),.048);k=dual?.27:.085
 }else{
 let pose=throwRig(min(release,t))
 pipe.position.copy(world(pose.target));pipe.position.add(V(-offset*sin(pose.angle),-offset*cos(pose.angle),-.049))
 pipe.rotation.z=-pose.angle
 if(t>=release){
 const s=t<7.02?(t-release)*16.5:t<7.81?3.795+(t-7.02)*11.6:t<8.57?12.959+(t-7.81)*15.8:t<9.37?24.967:24.967+5.79*(1-Math.pow(1-ease(t,9.37,10.15),.55))
 pipe.position.copy(zero).addScaledVector(axis,s+offset*(1-ease(t,6.79,7.02)));pipe.position.z=-.049*(1-ease(t,6.79,7.02))
 pipe.rotation.z=-PI/2-.102
 const axisNow=V(-cos(.102),sin(.102),0)
 if(t>=9.37&&t<sec.hit){
 const approach=(sec.hit-t)/.78
 const anchor=aim(sec.hit).addScaledVector(axisNow,-tipLength-5.77*approach)
 pipe.position.copy(anchor)
 }
 if(t>=sec.hit){
 const dt=max(0,t-sec.drive),spin=max(0,t-10.36)
 pipe.position.copy(aim(min(t,sec.drive))).addScaledVector(axisNow,-tipLength)
 pipe.position.x+=dt*1.84;pipe.position.y+=dt*1.85-dt*dt*5
 pipe.position.z-=dt*2.88;pipe.rotation.z+=dt*4.25;pipe.rotation.y=-spin*7
 pipe.visible=t<10.68
 }
 }
 if(wind){
 let {lift,load,whip}=pose
 const match=ease(t,5.25,5.74);camera([-.63+1.34*lift-.76*whip,.88-.43*load+.52*whip,1.64+2.33*match-.71*load+.56*whip],[-.07+.25*load-.34*whip-.28*(1-match),1.02,0],31+9*lift+4*whip,-.06+.14*lift-.15*whip)
 hit=t<6.37?5.23:t<6.74?6.43:6.79;origin=hit===5.23?V(-1.02,.04,0):hit===6.43?V(.51,.1,0):zero;k=.82
 }else if(t<7.81){
 let u=(t-7.02)/.79;let q=ease(u,.02,.8)
 camera([-14.84-u*1.7,.34+u*.27,1.51-1.72*q],[-7,1.26+2.8*q,.12],59+10*u,-.105+.22*u+.013*sin(t*59)*sin(PI*u))
 hit=7.22;origin=V(-10,.01,.3);k=1.78
 }else if(t<8.57){
 let u=(t-7.81)/.76,p=pipe.position
 camera([p.x+6-u*3,6.9-u*2.6,4.3+u*.2],[p.x-1,p.y,0],53-u*7,.19-.26*u)
 }else if(face){
 hero.root.position.set(0,.79,0);hero.update(t)
 let u=ease(t,8.57,9.37)
 camera([-1.4+.71*u,1.44+.31*u,1.47-.59*u],[-.23+.12*u,1.5+.16*u,.02],33-3*u,.055-.06*u)
 }else if(t<10.28){
 const u=ease(t,9.37,10.16),dt=max(0,t-sec.hit),shock=exp(-dt*16)*recoil
 camera([gx+2.7-u*1.35,4.39+.21*u,2.35-.91*u],[gx,4.76+shock*.13*sin(158*dt),0],31+12*recoil,-.07+.084*u+shock*.085)
 hit=sec.hit;origin=aim(t);k=.91
 }else if(t<10.79){
 const u=ease(t,10.28,10.73),q=max(0,t-sec.glass)
 camera([gx+2.17+.12*u,4.13+.17*u,-3.28+u*.22],[gx-.29,4.48+.09*sin(q*127)*exp(-q*6),0],44-9*u+10*ease(q,0,.1),-.16+.22*u)
 hit=sec.glass;origin=V(-37.18,4.67,0);k=1.8
 }else if(t<11.37){
 const u=ease(t,10.79,11.37)
 camera([-42.13-2.2*u,3.85-.23*u,1.91+1.08*u],[gx,gy-.16,gz],53-9*u,.09-.19*u)
 hit=sec.glass;origin=V(-37.6,4.7,0);k=1.6
 }else if(t<12.39){
 const u=ease(t,11.37,12.38),sh=max(0,t-sec.desk),j=max(0,t-sec.land)
 camera([gx+.33+1.16*u,3.49-.51*u,3.23],[gx-.2,gy+.09*sin(sh*118)*exp(-sh*7)+.06*sin(j*131)*exp(-j*9),gz],48+9*ease(sh,0,.14),-.09+.154*u)
 hit=t<11.93?sec.desk:sec.land;origin=t<11.93?V(-42.85,3.36,0):V(-44.64,2.63,.62);k=1
 }else{
 const u=ease(t,12.39,14.4)
 camera([-48.39-.31*u,3.74+.86*u,3.12-1.55*u],[-46.83-.64*u,3.16-.31*u,.45+.16*u],40-15*u,-.034+.042*u)
 }
 }
 // Align grip axis with the camera ray through the inked wrist.
 if(reach||wind&&t<release){
 const delta=pipe.position.z/cam.position.z
 pipe.position.x+=(cam.position.x-pipe.position.x)*delta
 pipe.position.y+=(cam.position.y-pipe.position.y)*delta
 }
 fx(t,pipe.position,hit,origin,k,axis)
 // Return the actual point of interest for camera QA, independently of lookAt.
 if(pre)return {at:guard.root.position.clone().add(V(0,-.24,0)),height:.65}
 if(reach)return {at:world([489,378]),height:.42}
 if(grip)return {at:hands.root.position.clone().add(V(0,.83*offset*ease(t,3.97,4.29),0)),height:.21}
 if(wind){const body=throwRig(t);return {at:world([body.x,body.y-95]),height:.55}}
 if(i<469)return {at:V(-7,1.35,0),height:2.4}
 if(face)return {at:hero.skull.getWorldPosition(V()),height:.504}
 if(i<515)return {at:pipe.position.clone(),height:1.5}
 return {at:m.at,height:.49}
 }
}
