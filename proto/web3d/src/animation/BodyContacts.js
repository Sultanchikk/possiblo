// All anchors are world-space Z-up. Pose input may be shared by the seek cache.
const bodySides417=[['L',1],['R',-1]];
function bodyContacts417(source,targets,cfg){
  const J={...source,p:{...source.p}};
  const legs=[],hands=[];
  for(const [s,sign] of bodySides417){
    const foot=targets['foot'+s];
    const joint=source['hj'+s].clone().sub(source.hip);
    legs.push({s,sign,joint,goal:foot??source['an'+s]});
    const grip=targets['wrist'+s];
    if(grip)hands.push({s,sign,goal:source['wr'+s].clone().lerp(grip.point,clamp(grip.weight??1,0,1))});
  }
  // Project the pelvis into the intersection of both leg reach spheres.
  // Hand reach can pull the root, but support takes priority.
  const root=source.hip.clone(), arm=DIM.ua+DIM.fa-.001;
  const reach=DIM.th+DIM.sh-cfg.kneeReserve;
  const shift=V3();
  for(let pass=0;pass<cfg.iterations;pass++){
    for(const {s,goal} of hands){
      const gap=goal.clone().sub(source['sh'+s]).sub(shift);
      const d=gap.length();
      if(d>arm)shift.addScaledVector(gap,1-arm/d);
    }
    shift.clampLength(0,cfg.rootTravel);
    for(const {joint,goal} of legs){
      const gap=root.clone().add(shift).add(joint).sub(goal);
      const d=gap.length();
      if(d>reach)shift.addScaledVector(gap,reach/d-1);
    }
  }
  for(const k of ['hip','neck','hc','shL','shR','elL','elR','wrL','wrR'])
    J[k]=source[k].clone().add(shift);
  for(const {s,sign,joint,goal} of legs){
    const h=J.hip.clone().add(joint);
    J['hj'+s]=h;
    [J['kn'+s],J['an'+s]]=ik(h,goal,DIM.th,DIM.sh,ap(J.Mp,1,sign*.11,.08));
  }
  for(const {s,sign,goal} of hands){
    const shoulder=J['sh'+s];
    const to=goal.clone().sub(shoulder);
    shoulder.addScaledVector(to,clamp(to.length()-arm,0,cfg.shoulderTravel)/Math.max(.001,to.length()));
    [J['el'+s],J['wr'+s]]=ik(shoulder,goal,DIM.ua,DIM.fa,ap(J.Mc,-.33,sign*.52,-1));
  }
  return J;
}
