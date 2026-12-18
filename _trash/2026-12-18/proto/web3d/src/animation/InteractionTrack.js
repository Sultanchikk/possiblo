// Absolute-time action clips, +X forward and Z up in the actor parent's frame.
// State is reconstructed for each sample including cloth history.
const interactions417={
  bind(actor,action,duration=3){
    if(!(duration>0))throw Error('Positive duration required');
    actor.actionTrack=(base,t)=>this.solve(base,action(clamp(t/duration,0,1)));
    return ()=>{actor.actionTrack=null;};
  },
  solve(base,a){
    const {hip,lean=0,yaw=0,head=0,twist=0,feet,hands={},grip=0}=a;
    const J={...base,hip,p:{...base.p,lean,twist,yaw,cR:grip,cL:.25,wfR:0,wfL:0}};
    J.Y=Rz(yaw);J.Mp=mul(J.Y,Ry(Math.min(0,lean)));
    J.Mc=mul(J.Y,Rz(twist),Ry(lean));J.Mh=mul(J.Y,Ry(head));
    J.neck=hip.clone().add(ap(J.Mc,0,0,DIM.torso));
    J.hc=J.neck.clone().add(ap(J.Mc,.015,0,DIM.neck)).add(ap(J.Mh,0,0,R_HEAD*.93));
    for(const [s,d] of bodySides417){
      const h=hip.clone().add(ap(J.Mp,0,d*DIM.hipW,-.05));
      J['hj'+s]=h;
      [J['kn'+s],J['an'+s]]=ik(h,feet[s],DIM.th,DIM.sh,ap(J.Y,1,.1*d,.34));
      const sh=J.neck.clone().add(ap(J.Mc,0,d*.167,-.062));
      const goal=hands[s]??sh.clone().add(ap(J.Mc,.048,d*.086,-.548));
      J['sh'+s]=sh;
      const pole=ap(J.Y,-.48,d*.64,-.88);
      // The palm is collinear with the forearm when wrist flex is zero.
      const extra=hands[s] ? .045 : 0;
      const [el,tip]=ik(sh,goal,DIM.ua,DIM.fa+extra,pole);
      J['el'+s]=el;
      J['wr'+s]=el.clone().lerp(tip,DIM.fa/(DIM.fa+extra));
    }
    return J;
  },
  sit(u){
    const down=ease(u,.17,.67),bend=ease(u,.04,.36)*(1-ease(u,.45,.83));
    const hip=V3(.34*(1-down),0,.888-.319*down);
    const hands={},feet={};
    for(const [s,d] of bodySides417){
      feet[s]=V3(.435,d*.127,.075);
      hands[s]=hip.clone().add(V3(.12+.216*down+.296*bend,d*.157,-.061+.151*down+.223*bend));
    }
    return {hip,feet,hands,lean:.038+.61*bend,head:.24*bend-.06*down};
  },
  pickUp(u,point){
    const reach=ease(u,.06,.4),lift=ease(u,.43,.83),grip=ease(u,.35,.44);
    const hip=V3(-.062*reach*(1-lift),0,.893-.141*reach*(1-lift));
    const goal=point.clone().lerp(V3(.324,-.164,1.374),lift);
    return {hip,lean:.51*reach-.39*lift,head:.44-.24*lift,twist:-.135*reach,
      feet:{L:V3(.12,.12,.075),R:V3(-.1,-.12,.075)},
      hands:{R:V3(.1,-.22,.81).lerp(goal,reach)},grip:grip*.81};
  },
  openDoor(u,handle){
    const reach=ease(u,.025,.28),push=ease(u,.34,.84),release=ease(u,.83,.98);
    const hip=V3(.71*push,-.036*push,.872-.064*Math.sin(push*Math.PI));
    return {hip,lean:.22*reach+.23*push,twist:.14*push,head:.18,
      feet:{L:V3(.1+.78*push,.11-.05*push,.075+.14*Math.sin(push*Math.PI)),R:V3(-.13+.53*ease(u,.59,.91),-.15,.075+.112*Math.sin(Math.PI*ease(u,.59,.91)))},
      hands:{R:V3(.1,-.18,.8).lerp(handle,reach).lerp(hip.clone().add(V3(.34,-.23,.01)),release)},
      grip:.84*ease(u,.23,.33)*(1-release)};
  },
  lieDown(u){
    const back=ease(u,.08,.81),relax=ease(u,.42,.96);
    const hip=V3(0,0,.124+.024*(1-back)),feet={},hands={};
    for(const [s,d] of bodySides417){
      feet[s]=V3(.625+.208*relax,d*.129,.096);
      hands[s]=V3(.269-.222*back,d*(.228+.064*Math.sin(back*Math.PI)),.225-.112*back);
    }
    return {hip,feet,hands,lean:-1.535*back,head:.18-1.66*ease(u,.18,.91)};
  },
  enterCar(u){
    const lower=ease(u,.1,.54),slide=ease(u,.28,.78),turn=ease(u,.51,.92);
    const hip=V3(-.04,1.294-.873*slide,.891-.469*lower);
    const yaw=1.57*(1-turn),bend=ease(u,.025,.32)*(1-ease(u,.67,.96));
    const feet={},hands={};
    for(const [s,d] of bodySides417){
      const v=ease(u,d>0?.58:.36,d>0?.98:.8);
      feet[s]=V3(-.04-.14*d,1.431,.075).lerp(V3(.532,.421+d*.11,.326),v);
      feet[s].z+=.31*Math.sin(v*Math.PI);
      hands[s]=hip.clone().add(ap(Rz(yaw),.13+.324*lower,d*.163,-.08+.45*turn));
    }
    return {hip,feet,hands,yaw,lean:.11+.73*bend,head:.62*bend};
  }
};
