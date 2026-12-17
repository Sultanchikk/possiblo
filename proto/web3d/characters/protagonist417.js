// Facial geometry only, adapted from claude/kirito-lysyi-lico:
// lib/Kirito.js dotFace and lib/kirito_lysyi/kfilm.js addPupils.
const facePalette417=['#e8e2d8','#15111d','#ffffff','#91c9ef'].map(c=>flatM(c));
const kiritoLooks417={
  serious:    { eye: 'dot', lid: 0.5, lt: 0.12, lidLine: 1, mouth: 'line', mw: 0.034, solid: 1 },
  surprised:  { eye: 'dot', er: 0.9, brow: [0.098, -0.006, 0.01], mouth: 'o', mw: 0.013, mh: 0.018 },
  angry:      { eye: 'dot', lid: 0.36, lt: 0.5, brow: [0.062, 0.03, -0.004], mouth: 'line', mw: 0.03, ma: -0.004 },
  sad:        { eye: 'dot', er: 0.92, brow: [0.068, -0.022, 0.004], mouth: 'curve', mw: 0.03, mc: -0.016 },
  worried:    { eye: 'dot', brow: [0.074, -0.024, 0.006], mouth: 'wavy', mw: 0.032 },
  determined: { eye: 'dot', lid: 0.24, lt: 0.4, brow: [0.06, 0.036, -0.006], mouth: 'smirk', mw: 0.036 },
  smug:       { eye: 'dot', lid: 0.52, lt: -0.1, lidLine: 1, mouth: 'smirk', mw: 0.038 },
};
// a "sausage" (user 2026-12-16): an even-width band along pts (no taper) with round caps; used for brows and mouths
function sausage417(F, pts, T, m, lift) {
  const n = pts.length, b = F.vs.length, h = T / 2;
  pts.forEach(([u, v], i) => { const a = pts[Math.max(i - 1, 0)], c = pts[Math.min(i + 1, n - 1)], du = c[0] - a[0], dv = c[1] - a[1], L = Math.hypot(du, dv) || 1;
    F.vs.push(proj(u - dv / L * h, v + du / L * h, lift)); F.vs.push(proj(u + dv / L * h, v - du / L * h, lift)); });
  for (let i = 0; i < n - 1; i++) { F.fs.push([b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2]); F.mi.push(m); }
  for (const [u, v] of [pts[0], pts[n - 1]]) F.fan(ell(u, v, h, h, 16), m, lift + .0001);
}
// face proportions (user 2026-12-16: "make the features more natural"): brow and mouth thickness, brow length, eye and pupil size
const FACE417_STYLE = { browT: .013, browL: .9, mouthT: .011, eyeK: .9, pupK: .55, mouthL: .72, mouthTalk: .92 };   // user 2026-12-16: option B; a shorter mouth at rest, a little wider while he speaks
// The approved Kirito face (tartarus, user 2026-12-17: "черты лица утверждённого Кирито перенести в него"): a plain string state
// becomes the live face the tartarus Kirito uses (the anim branch: eye size .027, live pupils that jump between gaze targets).
// Deterministic in t (same hash and timing as tkSaccade in characters/tartarus417_kit.js), so frame seeks and parallel renders agree.
const kiritoHash417 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function kiritoSaccade417(t, seed = 0) { let t0 = 0, i = 0; while (i < 400) { const d = .5 + .8 * kiritoHash417(i * 3 + 1 + seed); if (t0 + d > t) break; t0 += d; i++; }
  const at = k => k < 0 ? [0, 0] : [(kiritoHash417(k * 3 + 2 + seed) - .5) * .5, (kiritoHash417(k * 3 + 3 + seed) - .5) * .28], a = at(i - 1), b = at(i), u = Math.min(1, (t - t0) / .066);
  return { gaze: a[0] + (b[0] - a[0]) * u, gazeY: a[1] + (b[1] - a[1]) * u }; }
function face417(mesh,state,t){
  if(state!=null&&typeof state!=='object')state={state,open:1,...(t!=null?kiritoSaccade417(t):{})};
  const anim=typeof state==='object'?state:null;
  state=anim?.state??state;
  const key=({idle:'serious',run:'determined',punch:'determined',palm_strike:'angry',hit:'surprised',dodge:'determined',crouch:'determined'})[state]||state;
  const p=Object.assign({},kiritoLooks417[key]||kiritoLooks417.serious,anim?.look||{},anim?.mouth||{});   // anim.look: blended expression (FaceActing417), anim.mouth: lip-sync (AnimeLipSyncController.paramsAt)
  const FS=FACE417_STYLE, F=new Face(), C=0, BK=1, LW=.017, R=(anim ? .027 : .031)*(p.er||1)*FS.eyeK, cy=.01;
  for(const sd of [-1,1]){
    const cx=sd*.07, ry=R*1.08, lid=Math.max(p.lid||0,1-(anim?.open??1));
    const lidAt=u=>cy+ry-2*ry*lid+(u-cx)*sd*-(p.lt||0)*.6;
    if(anim&&anim.open<.5){
      F.stroke(quad([cx-R,cy-.006],[cx,cy-.016],[cx+R,cy-.006]),.009,.009,C,.004);
    }else{
    F.fan(ell(cx,cy,R,ry,30).map(([u,v])=>[u,Math.min(v,lidAt(u))]),C,.004);
    if (p.lidLine) F.stroke([[cx - R * 1.45, lidAt(cx - R * 1.45) + 0.003], [cx + R * 1.45, lidAt(cx + R * 1.45) + 0.003]], LW, LW, C, 0.0042);

    }
    if (p.brow) { const [, tilt, arch] = p.brow, T = FS.browT, top = cy + ry - 2 * ry * (p.lid || 0) + T * .42 + (anim?.brow || 0) * .3, ui = cx - sd * 0.036 * FS.browL, uo = cx + sd * 0.04 * FS.browL;   // user 2026-12-16: a thick even "sausage" brow resting on the eye; tilt + : inner end lower (angry), - : inner end higher (sad); arch bends it gently
      const yi = top - tilt * .5, yo = top + tilt * .25; sausage417(F, quad([ui, yi], [(ui + uo) / 2, (yi + yo) / 2 + (arch || 0) * .8 + .003], [uo, yo], 9), T, C, 0.0042); }
    if(anim?.tear&&sd===-1){
      const v=cy-ry-.006-.083*anim.tear**3,r=.009*Math.min(1,anim.tear*4);
      F.fan(ell(cx,v,r,r*1.45),3,.005);
      F.fan(ell(cx-.002,v+.003,r*.36,r*.36),2,.0058);
    }
    if(anim&&anim.open<.5)continue;
    const top = Math.min(cy + ry, lidAt(cx)), bot = cy - ry, h = top - bot, rp = Math.min(R * FS.pupK, h * .5), vc = bot + h * 0.5 - h * 0.04 + (anim?.gazeY || 0) * ry, uc = cx - sd * 0.004 + (anim?.gaze || 0) * R;   // user 2026-12-16: big live pupils that move where he looks (gaze, gazeY in eye radii)
      const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; let u = uc + Math.cos(a) * rp, v = vc + Math.sin(a) * rp * 1.08; v = Math.min(v, lidAt(u) - 0.001);
        const du = (u - cx) / R, dv = (v - cy) / ry, dd = Math.hypot(du, dv); if (dd > 0.93) { u = cx + (u - cx) * 0.93 / dd; v = cy + (v - cy) * 0.93 / dd; } pts.push([u, v]); }
      F.fan(pts,1,.0052);
      const g = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.push([uc + sd * rp * 0.35 + Math.cos(a) * rp * 0.26, vc + rp * 0.3 + Math.sin(a) * rp * 0.26]); }
      if (vc + rp * 0.56 < lidAt(uc)) F.fan(g,2,.0058);
  }
  const ML=anim?.mouth?FS.mouthTalk:FS.mouthL, my=-.098,w=p.mw*1.35*ML,m=p.mouth,MT=FS.mouthT;   // anim.mouth = lip-sync params: he is speaking   // user 2026-12-16: every mouth line is an even "sausage" (round ends, no taper)
  if (m === 'line') sausage417(F, [[-w, my + (p.ma || 0)], [0, my + (p.ma || 0) * .35], [w, my - (p.ma || 0) * 0.3]], MT, C, 0.004);
  else if (m === 'curve') { const c = p.mc; sausage417(F, quad([-w, my + c * 0.55], [0, my - c * 0.75], [w, my + c * 0.55], 15), MT, C, 0.004); }
  else if (m === 'smirk') sausage417(F, quad([-w * 0.75, my - 0.002], [w * 0.15, my - 0.018], [w, my + 0.016], 15), MT, C, 0.004);
  else if (m === 'wavy') sausage417(F, Array.from({ length: 17 }, (_, i) => { const u = -w + i / 16 * 2 * w; return [u, my + 0.006 * Math.sin(i / 16 * Math.PI * 4)]; }), MT * .9, C, 0.004);
  else if (m === 'o') { const ow = p.mw * 1.15 * ML; F.fan(ell(0, my, ow + 0.007, p.mh * 1.15 + 0.007, 24), C, 0.004); F.fan(ell(0, my, Math.max(.002, ow - 0.004), Math.max(.002, p.mh * 1.15 - 0.004), 24), BK, 0.0046); }
  setGeo(mesh,F.vs,F.fs,F.mi);
}

function actor417(who, enemy=false, expression=()=>"idle"){
  const o={}, skin=cel417(enemy?'#0D0F12':'#15171C','#0b0d15',null,1);
  const shirt=enemy?cel417('#252c39','#0D0F12',null,.88):cel417('#E6E7F2','#9FA6BC');
  const pants=enemy?skin:cel417('#8891A2','#586072');
  const mesh=(geometry,material,width=1)=>M(geometry,material,anime.outline*width);
  const cap=(l,a,b,m)=>mesh(geo(...capsuleGeo(l,a,b)),m,.78);
  const oval=(a,b,c,m,ol,sq,off)=>mesh(geo(...ellipGeo(a,b,c,28,16,sq,off)),m,.78);
  const tube=(top,bottom,length,m)=>mesh(new THREE.CylinderGeometry(top,bottom,length,32)
    .rotateX(Math.PI/2).translate(0,0,length/2),m);
  o.head=mesh(new THREE.SphereGeometry(R_HEAD,56,40),skin);
  o.neck=cap(.14,.046,.043,skin);
  o.chest=mesh(new RoundedBoxGeometry(.264,enemy?.45:.367,.61,5,.081),shirt);
  const coords=o.chest.geometry.attributes.position;
  for(let i=0;i<coords.count;i++){
    const z=coords.getZ(i);
    coords.setY(i,coords.getY(i)*(1-.25*z));
  }
  o.chest.geometry.computeVertexNormals();
  const collar=mesh(new THREE.TorusGeometry(.082,.019,10,40),shirt,.72);
  o.chest.add(collar); collar.position.z=.306;
  if(!enemy){
    o.face=new THREE.Mesh(new THREE.BufferGeometry(),facePalette417);
    o.head.add(o.face);
    const patch=texCanvas(384,168,(c,w,h)=>{
      c.fillStyle='#101218'; c.fillRect(0,0,w,h); c.fillStyle='#fff';
      c.font='bold 150px sans-serif'; c.textAlign='center'; c.fillText('417',w/2,138);
    });
    const badge=new THREE.Mesh(new THREE.PlaneGeometry(.191,.084),new THREE.MeshBasicMaterial({map:patch}));
    badge.rotation.set(Math.PI/2,0,-Math.PI/2,'ZXY'); badge.position.set(-.134,0,.147); o.chest.add(badge);
    // the approved white lightning bolt, high on his right temple (same shape and place as characters/kirito_jumpsuit417.js)
    { const F = new Face(), x = -0.104, y = 0.146, s = 0.95;
      F.fan([[x, y + .05 * s], [x + .03 * s, y + .05 * s], [x + .012 * s, y + .012 * s], [x + .035 * s, y + .012 * s], [x - .012 * s, y - .05 * s], [x + .004 * s, y - .006 * s], [x - .018 * s, y - .006 * s]].reverse(), 0, .0042);
      o.bolt = new THREE.Mesh(new THREE.BufferGeometry(), facePalette417); setGeo(o.bolt, F.vs, F.fs, F.mi); o.head.add(o.bolt); }
  }else{
    const visor=mesh(new RoundedBoxGeometry(.074,.301,.067,3,.028),flatM('#C83232'));
    visor.position.set(.177,0,.013); o.head.add(visor); visor.layers.enable(2);
  }
  for(const s of ['L','R']){
    o['ua'+s]=cap(.29,.039,.032,skin); o['fa'+s]=cap(.28,.037,.026,skin);
    o['sleeve'+s]=tube(.093,.088,.211,shirt);
    const shoulder=oval(.092,.092,.061,shirt);
    o['sleeve'+s].add(shoulder);
    const cuff=mesh(new THREE.TorusGeometry(.087,.005,7,28),shirt,.45);
    cuff.position.z=.208; o['sleeve'+s].add(cuff);
    buildHand(o,s,skin,skin,cap,oval); o['gcf'+s].visible=false;
    o['tg'+s]=cap(.4,.093,.076,pants); o['sh'+s]=cap(.4,.044,.031,skin);
    o['crop'+s]=cap(enemy?.34:.148,.078,.066,pants);
    o['ft'+s]=oval(.103,.048,.041,skin,0,null,[.046,0,-.034]);
    for(let i=0;i<4;i++){
      const toe=oval(.031,.013,.017,skin); o['ft'+s].add(toe);
      toe.position.set(.13-.004*i,.016*(i-1.5),-.057);
    }
  }
  return {who,o,poseVisual(J,t){
    place(o.head,J.hc,J.Mh); place(o.chest,J.hip.clone().add(ap(J.Mc,0,0,.197)),J.Mc);
    segPlace(o.neck,J.neck,J.hc);
    if(o.face) face417(o.face,expression(t,J.p),t);
    for(const [s,sd] of [['L',1],['R',-1]]){
      for(const [key,start,end] of [['ua','sh','el'],['sleeve','sh','el'],['fa','el','wr'],
          ['tg','hj','kn'],['sh','kn','an'],['crop','kn','an']]){
        segPlace(o[key+s],J[start+s],J[end+s]);
      }
      poseHand(o,s,sd,J,J['wr'+s].clone().sub(J['el'+s]).normalize());
      place(o['ft'+s],J['an'+s],J.Y);
    }
    return J;
  }};
}
