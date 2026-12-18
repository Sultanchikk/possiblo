import * as T from 'three'
import {mesh,group,tube,texture} from '../../forms'
import {v,mix,ease} from '../../motion.mjs'
// Build factors (studio hero): limb/torso girth. Set before building a character.
export const BUILD={limb:1,torso:1,thigh:1,neck:1,cloth:1}

// A deformable cross-section sweep. The material frame is parallel transported
// through each bend so that the same mesh crosses the elbow or knee.
export function surface(parent,mat,count,n=18,guide=v(1,0,0)){
 const geo=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(count*n*3),3),index=[]
 geo.setAttribute('position',a)
 for(let j=0;j<count-1;j++)for(let i=0;i<n;i++){
 let k=j*n+i,l=j*n+(i+1)%n
 index.push(k,l,k+n,l,l+n,k+n)
 }
 for(let i=1;i<n-1;i++){let k=n*(count-1);index.push(0,i+1,i,k,k+i,k+i+1)}
 geo.setIndex(index)
 // Local ink coordinates deform with the cross sections.
 const uv=new T.BufferAttribute(new Float32Array(count*n*3),3)
 for(let j=0;j<count;j++)for(let i=0;i<n;i++)uv.setXYZ(j*n+i,Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n),j/(count-1))
 geo.setAttribute('chart',uv)
 const object=mesh(parent,geo,mat);object.frustumCulled=false
 const tangent=v(),u=v(),b=v(),pos=v()
 return (rows)=>{
 if(rows.length!==count)throw Error('Section count')
 u.copy(guide)
 for(let j=0;j<count;j++){
 let [p,w,h=w]=rows[j]
 tangent.subVectors(rows[Math.min(count-1,j+1)][0],rows[Math.max(0,j-1)][0]).normalize()
 if(Math.abs(u.dot(tangent))>.993)u.set(0,0,1)
 u.addScaledVector(tangent,-tangent.dot(u)).normalize()
 b.crossVectors(tangent,u)
 for(let i=0;i<n;i++){
 const angle=i*2*Math.PI/n
 pos.copy(p).addScaledVector(u,w*Math.cos(angle)).addScaledVector(b,h*Math.sin(angle))
 a.setXYZ(j*n+i,pos.x,pos.y,pos.z)
 }
 }
 a.needsUpdate=true;geo.computeVertexNormals()
 }
}
export function form(parent,mat,rows,guide,n=24,k=1){
 surface(parent,mat,rows.length,n,guide)(rows.map(([x,y,z,w,h])=>[v(x,y,z),w*k,(h??w)*k]))
}
export function dress(g,cloth,trim,skin,o={}){
 // Shirt, narrow collar and drop shoulder. The hem falls over the waistband.
 form(g,cloth,[
 [0,-.039,0,.218,.163],[0,-.032,0,.222,.169],[0,-.018,0,.219,.169],
 [0,.028,-.002,.209,.158],[0,.14,-.006,.176,.13],[0,.26,0,.185,.132],
 [0,.39,.008,.208,.145],[0,.493,.007,.23,.151],[0,.524,0,.247,.138],
 [0,.551,0,.237,.123],[0,.574,0,.203,.11],[0,.594,0,.143,.094],[0,.604,0,.095,.082]],undefined,36,BUILD.torso)
 form(g,skin,[[0,.57,0,.103,.087],[0,.605,0,.086,.083],[0,.623,0,.08,.08],[0,.82,0,.08,.08]].map(([x,y,z,w,h],i)=>[x,y,z,i?w*BUILD.neck:w,i?h*BUILD.neck:h]),undefined,48)
 form(g,trim,[[0,.592,0,.121,.099],[0,.606,0,.106,.095],[0,.612,0,.095,.089]])
 for(let d of [-1,1]){
 tube(g,[[.121*d,.589,.044],[.176*d,.568,.064],[.226*d,.524,.058]],.003,'#5c607b')
 tube(g,[[.192*d,.015,.039],[.173*d,.032,.072],[.148*d,.038,.093]],.0019,'#666980')
 }
 const seam='#4c506d'
 tube(g,[[-.119,.591,.032],[-.087,.584,.077],[0,.577,.105],[.09,.584,.073],[.119,.591,.032]],.0028,seam)
 tube(g,[[-.199,-.023,.077],[0,-.024,.17],[.199,-.023,.077]],.002,seam)
 for(let d of [-1,1]){
 tube(g,[[d*.194,.02,.017],[d*.177,.039,.061],[d*.142,.068,.091]],.0025,'#686b87')
 tube(g,[[d*.196,.454,.071],[d*.169,.426,.094],[d*.15,.421,.105]],.002,'#767690')
 }
 if(o.number===false)return
 const map=texture(256,128,c=>{c.font='bold 84px sans-serif';c.fillStyle='#41405d';c.fillText('417',52,95)})
 mesh(g,new T.PlaneGeometry(.17,.085),new T.MeshBasicMaterial({map,alphaTest:.3}),0,.403,.157)
}
const sat01=x=>Math.min(1,Math.max(0,x))
function bend(a,b,c,t){
 const p=t<=1?a.clone().lerp(b,t):b.clone().lerp(c,t-1)
 if(t>.79&&t<1.21)p.addScaledVector(a.clone().add(c).addScaledVector(b,-2),.0525*(1-Math.abs(1-t)/.21)**2)
 return p
}
// Elliptic profiles and offset centres describe the muscles and bony landmarks.
function panel(mat,part){
 const copy=mat.clone();copy.defines={...copy.defines,[part]:1}
 return copy
}
export function sleeves(g,cloth,trim,skin,d,o={}){
 // o.long: long sleeve (the arm wears the cloth): looser arm, no short-sleeve hem, ribbed cuff at the wrist (o.rib)
 const K={...BUILD},L=o.long?1.13:1
 const profile=[
 [.14,.065,.063,0],[.4,.067,.069,0],[.56,.066,.073,.006],[.68,.061,.069,.005],
 [.81,.054,.058,.002],[.92,.048,.051,0],[1,.049,.052,-.003],[1.075,.047,.05,0],
 [1.19,.056,.057,.002],[1.31,.058,.058,.005],[1.44,.053,.051,.006],[1.64,.043,.042,.004],
 [1.83,.035,.034,0],[1.93,.036,.033,0],[2,.033,.03,0]]
 const update=surface(g,panel(skin,'ARM'),profile.length,24)
 const sleeve=surface(g,panel(cloth,'SLEEVE'),8,24),seam=surface(g,o.long?cloth:trim,2),cuff=o.long?surface(g,o.rib||cloth,3,24):null
 return (a,b,c)=>{
 const point=t=>bend(a,b,c,t)
 let flex=c.clone().sub(a).normalize()
 const forward=v(0,0,1);forward.addScaledVector(flex,-flex.z).normalize()
 update(profile.map(([t,w,h,z])=>{const l=o.long&&t<1.8?L:1;return [point(t).addScaledVector(forward,z),w*K.limb*l,h*K.limb*l]}))
 if(cuff)cuff([[point(1.74),.047*K.limb*L],[point(1.8),.049*K.limb*L],[point(1.86),.043*K.limb*L]])
 const axis=b.clone().sub(a).normalize()
 const cap=a.clone().addScaledVector(axis,-.042)
 cap.x-=d*.009
 sleeve([[cap,.042,.047],[point(-.071),.062,.068],[point(-.033),.073,.079],
 [point(.053),.08,.084],[point(.22),.081,.089],...(o.long?[[point(.38),.075,.08],[point(.47),.068,.072],[point(.49),.066,.07]]:[[point(.38),.082,.088],[point(.47),.088,.088],[point(.49),.087,.084]])].map(([p,w,h])=>[p,w*K.cloth,h*K.cloth]))
 if(!o.long)seam([[point(.445),.088*K.cloth],[point(.457),.089*K.cloth]]);else seam([[point(.47),.001],[point(.48),.001]])
 }
}
export function stride(g,cloth,skin,d,o={}){
 // o.long: long trousers (the leg wears the cloth): looser leg, shorts taper into it, no shorts hem
 const K={...BUILD},L=o.long?1.17:1
 const profile=[
 [.3,.094,.10,.003,.007],[.52,.09,.095,.002,.006],[.655,.082,.087,0,.005],[.8,.07,.074,-.003,.004],
 [.904,.062,.066,-.004,0],[.965,.061,.067,0,.004],[1.01,.063,.068,0,.005],[1.082,.057,.059,.002,.002],
 [1.17,.057,.061,.004,-.004],[1.29,.064,.073,.005,-.011],[1.38,.063,.071,.005,-.012],
 [1.52,.055,.062,.002,-.01],[1.69,.043,.048,-.002,-.004],[1.84,.037,.041,-.002,0],
 [1.925,.041,.042,0,0],[2,.038,.04,0,0],[2.04,.04,.039,0,0]]
 // long trousers: one continuous leg from the hip, no separate shorts tube
 if(o.long)profile.unshift([.04,.094,.10,0,0],[.12,.094,.10,0,0],[.21,.094,.10,0,0])
 const update=surface(g,panel(skin,'LEG'),profile.length,24),shorts=surface(g,cloth,8,24)
 const hem=surface(g,panel(skin,'BORDER'),2,24)
 return (a,b,c)=>{
 const calf=c.clone().sub(b).normalize(),forward=v(0,0,1)
 forward.addScaledVector(calf,-calf.z).normalize()
 update(profile.map(([t,w,h,x,z])=>{const k=mix(K.thigh,K.limb,sat01((t-.3)/.9));if(o.long&&t<1.95){const u=sat01((t-.3)/1.55),r=(.104-.024*u+.012*sat01((.3-t)/.26))*k*L/1.17,ww=Math.max(w*k,r),hh=Math.max(h*k,r*1.06);return [bend(a,b,c,t).addScaledVector(forward,z*k*.5),ww,hh]}
  return [bend(a,b,c,t).addScaledVector(forward,z*k).add(v(x*d,0,0)),w*k,h*k]}))
 shorts((o.long?[[.1,.001],[.11,.001],[.12,.001],[.13,.001],[.14,.001],[.15,.001],[.16,.001],[.17,.001]]:[[.052,.066],[.128,.089],[.24,.099],[.39,.099],[.53,.096],[.6,.102],[.623,.103],[.64,.1]]).map(([t,r])=>[bend(a,b,c,t),r*K.cloth,r*1.18*K.cloth]))
 if(!o.long)hem([[bend(a,b,c,.581),.102*K.cloth,.121*K.cloth],[bend(a,b,c,.599),.103*K.cloth,.122*K.cloth]]);else hem([[bend(a,b,c,.58),.001,.001],[bend(a,b,c,.59),.001,.001]])
 }
}
export function shoe(g,skin,d){
 // Asymmetric forefoot, Achilles, heel counter and thin outsole.
 const leather=panel(skin,'SHOE')
 form(g,leather,[[0,.05,-.074,.026,.018],[0,.065,-.064,.053,.048],[0,.072,-.044,.061,.062],
 [0,.07,-.006,.063,.065],[0,.066,.022,.063,.06],[0,.053,.061,.057,.046],
 [-d*.004,.042,.103,.062,.037],[-d*.006,.037,.147,.073,.034],
 [-d*.013,.033,.181,.063,.029],[-d*.019,.034,.201,.044,.023],[-d*.024,.033,.213,.019,.012]])
 form(g,'#44415d',[[0,.021,-.078,.032,.011],[0,.014,-.059,.061,.014],[0,.013,.016,.067,.013],
 [0,.017,.082,.061,.012],[-.006*d,.014,.147,.077,.014],[-.014*d,.015,.187,.065,.014],[-.019*d,.024,.215,.032,.008]])
 const geo=g.children[1].geometry,pts=geo.attributes.position
 for(let i=0;i<pts.count;i++)if(pts.getY(i)<.006)pts.setY(i,0)
 geo.computeVertexNormals()
 for(let k=0;k<3;k++){
 let z=.036+k*.021,y=.119-k*.013
 tube(g,[[-.038,y-.017,z],[0,y,z+.003],[.038,y-.017,z]],.0037,'#74728b')
 }
 for(let k of [-1,1])tube(g,[[k*.058,.076,-.045],[k*.064,.062,.008],[k*.058,.035,.063]],.003,'#77728f')
}
export function smallHand(g,skin,d){
 const hand=group(g);hand.name=d<0?'brace':'other-hand'
 form(hand,panel(skin,'PALM'),[[0,.028,0,.033,.032],[0,.004,0,.034,.029],[0,-.018,.001,.041,.029],
 [-d*.003,-.038,0,.052,.03],[0,-.066,0,.052,.025],[0,-.083,0,.048,.022],[0,-.09,0,.04,.018]])
 const fingers=Array.from({length:4},()=>surface(hand,skin,8,12))
 const thumb=surface(hand,skin,6,12)
 return (p,curl,a,t)=>{
 hand.position.copy(p);hand.rotation.set(t,.84*d*(1-Math.abs(t)/1.5),a,'ZXY')
 for(let i=0;i<4;i++){
 const x=(i-1.5)*.024*d,len=[.087,.096,.088,.069][i],base=-.071+.004*Math.abs(i-1)
 let y=base,z=0,xx=x,rows=[]
 const curve=curl*(1+i*.106)
 for(const [at,r,bend] of [[0,.012,0],[.16,.013,.46],[.41,.011,.57],[.475,.012,.84],[.69,.01,1.45],[.764,.0104,1.58],[.94,.009,1.98],[1,.004,2.04]]){
 const dl=(at-(rows.at(-1)?.[3]||0))*len
 let tilt=curve*bend
 y-=dl*Math.cos(tilt);z-=dl*Math.sin(tilt);xx+=dl*(i-1.5)*d*.155*(1-curl)
 rows.push([v(xx,y,z),r,r*.92,at])
 }
 fingers[i](rows)
 }
 const spread=1-curl
 thumb([[-.021,-.012,-.004,.017],[-.044,-.037,-.004,.019],[-.054-.01*spread,-.056,-.015,.016],[-.057-.018*spread,-.074,-.026,.014],[-.048-.029*spread,-.092,-.029,.012],[-.045-.034*spread,-.1,-.029,.005]].map(([x,y,z,r])=>[v(d*x,y,z),r]))
 }
}
