// Positions are metres. The positive X direction points from the facade to the street.
import {V,sin,cos,PI,exp,ease,max,min} from './mesh.mjs'
export const FPS=60,FRAMES=864,WALL=-37.42,FLOOR=2.52
export const beat=Object.freeze({hit:609,drive:613,glass:640,through:648,desk:694,land:718,rest:804})
export const sec=Object.fromEntries(Object.entries(beat).map(([k,v])=>[k,v/FPS]))
const {hit,drive,glass,through,desk,land,rest}=sec
const sat=x=>min(1,max(0,x))
export function motion(t){
 const recoil=ease(t,hit,hit+.13),defend=ease(t,9.5,10.1)
 let x=-33,y=4.65+.026*sin(t*5),z=0,roll=-.04
 // Hold for the contact drawing, then carry momentum across the cut.
 const a=sat((t-drive)/(glass-drive)),b=sat((t-glass)/(through-glass))
 x-=4.12*(a*a*(1.65-.65*a))+.56*b
 y+=.204*a-.05*b
 roll+=.32*recoil-.19*a+.14*b
 if(t>=through){
 const u=sat((t-through)/(desk-through)),w=sat((t-desk)/(land-desk)),s=max(0,t-land)
 x=-37.68-5.18*u*(1.19-.19*u)-1.79*w-2.62*(1-exp(-3.05*s))
 y=4.80+.27*u-1.52*u*u+.14*w-.941*w*w+.235*absBounce(s)
 roll=.23+.9*u+.41*w+.03*w+.13*exp(-s*4)*sin(14*s)
 z=.34*sin(u*1.85)+.28*w
 }
 return {x,y,z,roll,defend,recoil,at:V(x,y,z)}
}
function absBounce(u){return Math.abs(sin(u*10))*exp(-4.5*u)}
export function aim(t){const {x,y,z,roll}=motion(t);return V(x+.244*cos(roll),y+.244*sin(roll),z)}
export const visibility=t=>({inside:t>=sec.through,damaged:t>=sec.glass,down:t>=sec.land})
