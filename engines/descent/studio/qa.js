// Scene QA (run before any render: node render.cjs <scene> --qa). Sweeps every frame:
//  BODY_IN_SOLID  a character proxy (head, chest, pelvis, hands, elbows, knees, feet) inside a set solid
//  BODY_IN_BODY   two characters overlapping (unless world.allow(partA, 'char:<name>'))
//  FLOOR          a body vertex under the floor
//  CAM_*          the camera had to be moved (behind a wall, in a solid, in a body, too close)
// Intentional contact is declared with world.allow(part, solidId) for the beat that needs it.
export function sweep({duration,fps=30,step=1,pose,cams,world,characters}){
 const issues=[],seen=new Map()
 const add=(t,kind,msg)=>{const k=kind+' '+msg;const s=seen.get(k);if(s&&t-s.t1<=step/fps*1.5){s.t1=t;return};const r={t0:t,t1:t,kind,msg};seen.set(k,r);issues.push(r)}
 for(let f=0;f<=Math.round(duration*fps);f+=step){const t=f/fps
  pose(t)
  for(const c of characters){const r=c.h.last()
   for(const b of world.audit(r.proxies))add(t,'BODY_IN_SOLID',`${c.name}.${b.part} in ${b.solid} ${b.cm} cm`)
   for(const n of r.notes||[])if(/BLOCKED/.test(n))add(t,'LIMB_BLOCKED',c.name+' '+n)
   if(c.floorCheck!==false){const low=c.h.lowest();if(low<(c.floor||0)-.004)add(t,'FLOOR',`${c.name} ${((c.floor||0)-low)*100|0} cm under`)}}
  for(let i=0;i<characters.length;i++)for(let j=i+1;j<characters.length;j++){
   const A=characters[i],B=characters[j]
   for(const a of A.h.last().proxies)for(const b of B.h.last().proxies){const d=a.p.distanceTo(b.p)-a.r-b.r
    if(d<-.01&&!world.allowed.has(a.name+'|char:'+B.name)&&!world.allowed.has(b.name+'|char:'+A.name))add(t,'BODY_IN_BODY',`${A.name}.${a.name} / ${B.name}.${b.name} ${(-d*100).toFixed(1)} cm`)}}
  if(cams){const c=cams(t);if(c&&c.note)add(t,'CAM',c.note.replace(/ -?\d+(\.\d+)?$/,''))}
 }
 const fmt=issues.map(r=>`${r.kind} ${r.t0.toFixed(2)}-${r.t1.toFixed(2)} s: ${r.msg}`)
 const fail=issues.some(r=>r.kind!=='CAM')
 return {fail,issues:fmt,log:world.log}
}
