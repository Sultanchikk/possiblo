// Court film FX: anime screen devices (DIRECTING.md fight grammar). Screen-space, deterministic by time, eased.
//   const an=Court.fx.anime(stage)            // draws into stage.overlay (screen pixels, 1920x1080) + filters on stage.root
//   an.focus({t0,dur,x,y,mode})   radial focus lines: 'in' bursts in from the frame edge toward the subject and snaps away,
//                                 'hold' stays while the beat holds, 'out' explodes outward (reveal). x,y = screen focus point.
//   an.speed({t0,dur,dir,width})  parallel speed streaks along dir (rad, screen), for follows and whip pans
//   an.impact({t0,frames,mode,x,y})  impact frame: 'bw' (black/white high contrast), 'invert' (inverted silhouettes),
//                                 'white' (one 60 % white frame); a radial burst of spikes over it. frames at 24 fps.
//   an.whip({t0,dur,dir,amount})  whip-pan motion blur on the whole picture (BlurFilter strength along x or y)
//   an.flash({t0,dur,alpha,color}) a short screen flash (soft, additive)
//   an.vignette({t0,dur,alpha})   dark edges for tension / exhaustion
//   helpers (pure): an.hitStop(t,[[tHit,hold],...]) -> warped scene time (frozen hold at each contact, then continues)
//                   an.bump(t,t0,amp,dur) -> a camera zoom punch (fast in, eased back); an.shake(t,t0,amp,dur) -> px
//   in draw(t): an.update(t) AFTER stage.cam is set.
(function(){
const C=window.Court,{sin,cos,PI,max,min,abs,floor,hypot,atan2}=Math,INK=0x100b12,R=C.rand,E=C.ease,TAU=PI*2
C.fx.anime=(stage,opts={})=>{
 const W=C.W,H=C.H
 const g=new PIXI.Graphics(),add=new PIXI.Graphics();add.blendMode='add'
 stage.overlay.addChild(g,add)
 const cm=new PIXI.ColorMatrixFilter(),blur=new PIXI.BlurFilter({strength:0,quality:3})
 const list=[]
 const api={g,add,list,
  add(kind,o){list.push(Object.assign({kind,seed:1},o));return api},
  focus:o=>api.add('focus',o),speed:o=>api.add('speed',o),impact:o=>api.add('impact',o),whip:o=>api.add('whip',o),
  flash:o=>api.add('flash',o),vignette:o=>api.add('vignette',o),
  hitStop(t,stops){let off=0;for(const [th,hold] of stops){if(t<=th)break;off+=min(t-th,hold)}return t-off},
  bump(t,t0,amp=.08,dur=.35){const k=t-t0;if(k<0||k>dur)return 0;return k<.05?amp*E.out(k/.05):amp*(1-E.out((k-.05)/(dur-.05)))},
  shake(t,t0,amp=20,dur=.3){const k=t-t0;if(k<0||k>dur)return 0;return amp*(1-k/dur)},
  update(t){g.clear();add.clear();let bx=0,by=0,mat=null
   for(const e of list){const k=t-e.t0,D=e.dur??(e.kind==='impact'?(e.frames||2)/24:.4);if(k<0||k>=D)continue
    const r=draw[e.kind](e,k,D,t);if(!r)continue
    if(r.blur){bx=max(bx,r.blur[0]);by=max(by,r.blur[1])}
    if(r.mat)mat=r.mat}
   // own filters are appended once to whatever the root already has (e.g. the lib/post.js chain) and toggled
   const r=stage.root;if(!(r.filters||[]).includes(blur))r.filters=[...(r.filters||[]),blur,cm]
   blur.enabled=!!(bx||by);blur.strengthX=bx;blur.strengthY=by
   cm.enabled=!!mat;if(mat){cm.reset();mat(cm)}},
 }
 // radial lines between an inner ellipse (clear zone round the subject) and the frame edge
 function radial(cx,cy,n,inner,len,seed,a,w0,col){
  for(let i=0;i<n;i++){const sd=seed*17+i,an=i/n*TAU+(R(sd)-.5)*TAU/n,ri=inner*(.85+R(sd+1)*.5)
   const ro=ri+len*(.6+R(sd+2)*.7),w=w0*(.4+R(sd+3)*.9),ux=cos(an),uy=sin(an),nx=-uy,ny=ux
   // a tapered wedge: wide at the frame edge, a point toward the subject
   g.poly([cx+ux*ri,cy+uy*ri,cx+ux*ro+nx*w,cy+uy*ro+ny*w,cx+ux*ro-nx*w,cy+uy*ro-ny*w]).fill({color:col,alpha:a})}}
 const draw={
  focus(e,k,D){const x=e.x??W/2,y=e.y??H/2,mode=e.mode||'in',n=e.n??70,far=hypot(W,H)*.75,st=floor(k*12)
   let inner,a
   if(mode==='in'){const u=E.snap(C.clamp(k/.12)),v=E.in(C.clamp((k-(D-.12))/.12));inner=C.mix(far,e.inner??260,u)+v*far*.6;a=1-v}
   else if(mode==='out'){const u=E.out(C.clamp(k/D));inner=C.mix(e.inner??120,far,u);a=1-E.in(u)}
   else{inner=(e.inner??280)*(1+.04*sin(k*40));a=C.clamp(k/.06)*(1-C.clamp((k-D+.1)/.1))}
   radial(x,y,n,inner,far,e.seed*31+st,a*(e.alpha??.85),(e.w??14),e.color??0xffffff)
   if(e.ink!==false)radial(x,y,floor(n*.35),inner*1.05,far,e.seed*53+st,a*.5,(e.w??14)*.6,INK)},
  speed(e,k,D){const d=e.dir??0,ux=cos(d),uy=sin(d),nx=-uy,ny=ux,n=e.n??46,a=C.clamp(k/.05)*(1-C.clamp((k-D+.08)/.08))*(e.alpha??.8),span=hypot(W,H)
   for(let i=0;i<n;i++){const sd=e.seed*41+i,off=(R(sd)-.5)*span,len=(200+R(sd+1)*600)*(e.len??1),per=.18+R(sd+2)*.2,q=((k+R(sd+3)*per)%per)/per
    const along=-span/2+q*(span+len),cx=W/2+ux*along+nx*off,cy=H/2+uy*along+ny*off,w=(2+R(sd+4)*6)
    g.moveTo(cx,cy).lineTo(cx-ux*len,cy-uy*len).stroke({width:w,color:R(sd+5)<.25?INK:0xffffff,alpha:a*(R(sd+5)<.25?.5:1),cap:'round'})}},
  impact(e,k,D){const fr=floor(k*24),mode=e.mode||'bw',x=e.x??W/2,y=e.y??H/2
   if(mode==='white'){g.rect(0,0,W,H).fill({color:0xffffff,alpha:.6});return null}
   // the burst: big black (bw) or white (invert) spikes from the contact point, re-seeded each frame
   const col=mode==='bw'?INK:0xffffff
   for(let i=0;i<22;i++){const sd=e.seed*13+fr*7+i,an=i/22*TAU+R(sd)*.2,L=600+R(sd+1)*900,w=30+R(sd+2)*50
    g.poly([x,y,x+cos(an-.02)*L-sin(an)*w,y+sin(an-.02)*L+cos(an)*w,x+cos(an)*L*1.1,y+sin(an)*L*1.1]).fill({color:col,alpha:.9})}
   g.circle(x,y,120+fr*40).fill({color:mode==='bw'?0xffffff:INK,alpha:.95})
   return {mat:m=>{if(mode==='invert'){m.desaturate();m.contrast(1.6,true);m.negative(true)}else{m.desaturate();m.contrast(1.5,true);m.brightness(1.3,true)}}}},
  whip(e,k,D){const u=sin(PI*C.clamp(k/D)),amt=(e.amount??60)*u,vert=abs(sin(e.dir??0))>.7;return {blur:vert?[2,amt]:[amt,2]}},
  flash(e,k,D){const a=(e.alpha??.7)*(1-E.out(k/D));add.rect(0,0,W,H).fill({color:e.color??0xffffff,alpha:a});return null},
  vignette(e,k,D){const a=(e.alpha??.55)*C.clamp(k/.3)*(1-C.clamp((k-D+.3)/.3))
   for(let i=0;i<8;i++){const q=i/8;g.ellipse(W/2,H/2,W*(.95-q*.04)+i*60,H*(.95-q*.04)+i*40).stroke({width:90,color:INK,alpha:a*(.08+q*.1)})}
   return null},
 }
 return api
}
})()
