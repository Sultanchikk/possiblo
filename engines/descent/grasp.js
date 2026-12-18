import {surface,form} from './anatomy'
import {group} from './forms'
import {v,ease,mix} from './motion.mjs'
// Origin at the wrist. All fingers are drawn around the same neck axis as the torso.
export const neckX=.161,neckZ=-.048,radius=.08
export function digits(i,open){
 let rows=[],dy=(1.5-i)*.035
 for(let j=0;j<=14;j++){
 let u=j/14,r=.0185-.003*u-(j===14?.011:j===13?.003:0)
 let a=-.96+u*[2.28,2.45,2.27,1.91][i],rho=radius+r+.0007
 let x=neckX+rho*Math.sin(a),z=neckZ+rho*Math.cos(a)
 let spread=(1.5-i)*u*.026
 rows.push([v(mix(x,.077+.17*u,open),dy+spread*open+.005*Math.sin(u*Math.PI),mix(z,.024+u*.131,open)+.038*open*(1-open)),r,r])
 }
 return rows
}
export function grasp(body,mat){
 const palm=group(body);palm.name="contact"
 form(palm,mat,[[-.041,0,-.008,.046,.042],[-.009,0,0,.053,.038],[.027,0,.005,.066,.04],[.058,.001,.009,.072,.036],[.078,0,.014,.068,.027],[.085,0,.013,.063,.019]],v(0,1,0))
 const thumb=surface(palm,mat,7,14,v(0,1,0))
 const fingers=Array.from({length:4},()=>surface(palm,mat,15,12,v(0,1,0)))
 return (w,t)=>{
 palm.position.copy(w)
 let out=ease(t,5.202,5.33)
 thumb([[.022,.016,.003,.036],[.041,.031,-.038,.032],[.055,.04,-.078,.028],[.076,.039,-.12,.025],[.106,.035,-.141,.022],[.132,.031,-.149,.017],[.14,.03,-.15,.007]].map(([x,y,z,r],k)=>[v(x-out*k*.014,y-out*k*.003,z-out*k*.004),r]))
 fingers.forEach((fn,i)=>fn(digits(i,ease(t,5.205+.009*i,5.35+.009*i))))
 }
}
