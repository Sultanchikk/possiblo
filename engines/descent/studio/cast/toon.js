// Character cel materials for the studio cast: two-tone light from a world key, scene-coloured rim,
// drawn anatomy strokes (ARM/LEG/SLEEVE/PALM/BORDER defines from body.js), a drawn face (PORTRAIT)
// and an inverted-hull ink outline with constant screen width.
import * as T from 'three'
// One light rig shared by every character material (uniform objects are shared by reference).
export const LIGHT={keyDir:{value:new T.Vector3(.5,.8,.4).normalize()},keyColor:{value:new T.Color('#fff1de')},
 rimDir:{value:new T.Vector3(-.6,.3,-.7).normalize()},rimColor:{value:new T.Color('#ffb070')},rimAmount:{value:.85},
 shadeTint:{value:new T.Color('#5a4a9a')},pxWorld:{value:.0011},inkWidth:{value:2.4}}
const FACE=`
 float fill(float d){float aa=max(fwidth(d)*.75,.0012);return 1.-smoothstep(-aa,aa,d);}
 float sdEllipse(vec2 p,vec2 r){float k=length(p/r);return (k-1.)*min(r.x,r.y);}
 float sdSeg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
 float sdBolt(vec2 p){ // lightning bolt polygon approximated by 3 thick segments
  float d=sdSeg(p,vec2(.05,.16),vec2(-.035,.01))-.028;
  d=min(d,sdSeg(p,vec2(-.035,.01),vec2(.04,.02))-.024);
  d=min(d,sdSeg(p,vec2(.04,.02),vec2(-.05,-.17))-.02);return d;}
 float sdBox(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
 // distance to the parabola piece y=a*x*x, |x|<w (good enough for strokes)
 float sdPar(vec2 p,float a,float w){float x=clamp(p.x,-w,w);return length(vec2(p.x-x,(p.y-a*x*x)/sqrt(1.+4.*a*a*x*x)));}
 // tapered stroke along a parabola: thick in the middle, thin at the ends
 float stroke(vec2 p,float a,float w,float th){float k=clamp(abs(p.x)/w,0.,1.);return sdPar(p,a,w)-th*(1.-.6*k*k);}
 // ---- rich eye (D-level detail, own designs): e = eye-local coords, x>0 = outer corner ----
 // R eye radii; irisA/irisB iris bottom/top colours; ir iris radius; sclera 1 = white of the eye shows;
 // hl 0 = two round highlights, 1 = bolt highlight; heavy 0..1 = permanent upper lid (cool look)
 vec3 richEye(vec3 col,vec3 dark,vec2 e,vec2 R,vec3 irisA,vec3 irisB,float ir,float sclera,int hl,float heavy,float lidW){
  float sq=clamp(squint,0.,1.),hp=clamp(smile,0.,1.),sh=clamp(blink,0.,1.),k=clamp(1.-e.x*e.x/(R.x*R.x),0.,1.);
  vec2 Rs=R*mix(1.,1.14,shock);
  float ell=sdEllipse(e,Rs);
  float top=Rs.y*(1.-.55*heavy)-.07*sq-.045*angry+.015*sad+(.75*angry-.6*sad)*e.x*(1.+heavy)+.03*shock;
  float bot=-Rs.y*.95+.045*sq+hp*Rs.y*1.6*k;
  float cy=-Rs.y*.12+Rs.y*.55*(e.x*e.x)/(R.x*R.x);
  top=mix(top,cy,sh);bot=mix(bot,cy-.004,sh);
  float inE=fill(max(ell,max(e.y-top,bot-e.y)))*(1.-smoothstep(.45,.75,sh)); // closed: only the white lid line
  vec2 ic=e-look*vec2(.04,.03)-vec2(0.,-.006);
  vec3 eye=sclera>.5?vec3(.95,.95,1.):irisB;
  float irM=sclera>.5?fill(length(ic)-ir):1.;
  vec3 iris=mix(irisA,irisB,smoothstep(-ir*.9,ir*.5,ic.y));
  iris=mix(iris,irisB*.4,smoothstep(ir*.7,ir,length(ic))*step(.5,sclera));
  eye=mix(eye,iris,irM);
  float pr=ir*.46*mix(1.,.55,shock)*(1.-.2*angry)+ir*.12*sad;
  eye=mix(eye,vec3(.01,.008,.03),fill(length(ic-vec2(0.,.008))-pr));
  vec2 h1=ic-vec2(ir*.38,ir*.42);
  float hlM=hl==1?fill(sdBolt(h1/(ir*1.25)*.62)*ir*2.):fill(length(h1)-ir*(.3+.12*sad));
  eye=mix(eye,vec3(1.),hlM);
  eye=mix(eye,vec3(.92,.96,1.),fill(length(ic+vec2(ir*.36,ir*.48))-ir*(.13+.1*sad)));
  eye=mix(eye,dark*.85,smoothstep(-.02,-.004,ell));
  col=mix(col,eye,inE);
  // upper lid line (thick, with an outer flick), lower lid line (thin, outer half), all in face ink
  float lid=fill(max(abs(e.y-top)-lidW*(1.-.35*abs(e.x)/R.x),abs(e.x)-R.x*1.06));
  lid+=fill(sdSeg(e,vec2(R.x*.92,top+.003),vec2(R.x*1.18,top+.035+.02*angry-.02*sad))-lidW*.45)*(1.-sh);
  float low=fill(max(abs(e.y-bot)-.006,max(abs(e.x)-R.x*.9,-e.x)))*(1.-sh);
  col=mix(col,dark,clamp(lid+low*.8,0.,1.));
  return col;}
 // rich mouth: line, smile curve, open grin with tongue, gritted teeth, sad wobble, talk shape
 vec3 richMouth(vec3 col,vec3 dark,vec3 base,vec2 m,float W){
  float hp=clamp(smile,0.,1.);
  if(talk>.05){float g=fill(sdEllipse(m+vec2(0.,.02*talk),vec2(W*.6,.06*talk+.006)));col=mix(col,dark,g);
   col=mix(col,base*.6+vec3(.25,.04,.08),g*fill(sdEllipse(m+vec2(0.,.02*talk),vec2(W*.48,.045*talk+.002))));return col;}
  if(hp>.35){float w=W*(1.+.35*hp),bot=-.11*hp*(1.-m.x*m.x/(w*w))-.01;
   float g=fill(max(abs(m.x)-w,max(m.y-.012-.25*m.x*m.x,bot-m.y)));col=mix(col,dark,g);
   col=mix(col,base*.5+vec3(.3,.05,.1),g*fill(max(abs(m.x)-w*.82,max(m.y-.0-.25*m.x*m.x,bot+.012-m.y))));
   col=mix(col,vec3(.9,.35,.45),g*fill(sdEllipse(m-vec2(0.,-.07*hp),vec2(w*.42,.03*hp))));return col;}
  if(angry>.45){float g=fill(sdBox(m,vec2(W*1.35,.045))-.012);col=mix(col,dark,g);
   col=mix(col,base,g*fill(min(abs(m.y)-.004,abs(fract(m.x*30.+.5)-.5)/30.-.002)));return col;}
  float a=1.2+2.*hp-4.*sad,w=W*(1.+.3*hp-.2*sad);
  vec2 mm=vec2(m.x,m.y+.01*sad*sin(m.x*55.));
  col=mix(col,dark,fill(stroke(mm,a,w,.017)));
  return col;}
 vec3 face(vec3 col,vec3 P,vec3 ink){
  // the drawn face lives on the front of the head (decal projected along +z, so it slides on turns)
  vec3 dark=ink;
  if(P.z>.15){
   vec2 p=P.xy/1.22;float side=sign(p.x);vec2 q=vec2(abs(p.x),p.y);
   vec2 e=q-vec2(.33+.012*look.x*side,.03+look.y*.02);
   float shut=clamp(blink,0.,1.);
#ifdef FACE_A
   // Eyes: round black ovals cut flat on top by a thick brow that is fused to them (style D).
   float ang=.42*angry-.3*sad;
   float browY=.14-.05*squint+.06*shock-.025*angry+.03*sad*(q.x-.33)/.1;
   vec2 eo=e-vec2(look.x*side*.025,look.y*.02);
   float er=mix(.118,.15,shock);
   float eye=sdEllipse(eo,vec2(er,er*1.2*(1.-.75*shut)));
   float cut=(e.y-(browY-.02+ang*(e.x)))*1.;
   float eyeIn=fill(max(eye,cut));
   col=mix(col,dark,eyeIn);
   float hl=fill(length(eo-vec2(.045*side,.06-.03*shut)*vec2(side,1.)-vec2(0.,0.))-.03*(1.-shut));
   bool inv=dark.r>.5;vec3 hlC=inv?vec3(.06,.05,.1):vec3(1.);
   col=mix(col,hlC,hl*eyeIn*step(shock,.5));
   // shock: white eye with a small pupil
   float pup=fill(length(eo-look*.03)-.045);
   col=mix(col,mix(inv?dark:vec3(.97),inv?vec3(.06,.05,.1):dark,pup),eyeIn*step(.5,shock));
   float brow=fill(sdSeg(e,vec2(-.12,browY-.012+ang*(-.12)),vec2(.135,browY+.012+ang*.135))-.034);
   col=mix(col,dark,brow);
#endif
#ifdef FACE_D
   // The original Descent face (white.js PORTRAIT), unchanged in shape: short thick brows, blue-iris eyes with
   // two highlights, lid and under-eye lines, a small mouth that opens with effort. Strokes use the face ink.
   float exert=clamp(angry*.8+talk*.7,0.,1.),focus=clamp(angry*.9+squint*.5-sad*.4,0.,1.);
   vec2 p0=vec2(abs(P.x)-.332,P.y);
   float brow=fill(length(vec2(p0.x-clamp(p0.x,-.113,.113),p0.y-.325+.073*exert+.42*p0.x*p0.x-p0.x*mix(-.16,.34,focus)+.05*shock))-.028);
   col=mix(col,dark,brow);
   vec2 qe=p0-vec2(0.,-.006);float height=max(.025,1.-shut);qe.y/=height;
   float outer=length(qe/vec2(.127,.166))-1.;
   float irisM=fill(max(outer,qe.y-.084));
   vec3 eye=mix(vec3(.21,.30,.44),vec3(.010,.006,.025),smoothstep(-.144,-.022,qe.y));
   eye=mix(eye,vec3(.010,.006,.025),fill(length(qe-vec2(0.,.019))-.095));
   eye=mix(eye,vec3(1.),fill(length(qe-vec2(.044,.041))-.036));
   eye=mix(eye,vec3(.92,.97,1.),fill(length(qe-vec2(-.044,-.054))-.014));
   eye=mix(eye,dark,smoothstep(-.1,-.02,outer));
   col=mix(col,eye,irisM);
   vec2 lp=vec2(p0.x,p0.y-.083*height+.021*shut-p0.x*p0.x*shut*2.4);
   col=mix(col,dark,fill(length(vec2(lp.x-clamp(lp.x,-.131,.131),lp.y))-.021));
   vec2 ul=vec2(p0.x,p0.y+.2-p0.x*p0.x*1.95);
   col=mix(col,mix(col,dark,.6),fill(length(vec2(ul.x-clamp(ul.x,-.084,.084),ul.y))-.0065)*(1.-shut));
   vec2 mo=vec2(P.x,P.y+.313-.65*P.x*P.x-.12*smile*P.x*P.x*4.+.05*sad*P.x*P.x*4.);
   col=mix(col,dark,fill(length(vec2(mo.x-clamp(mo.x,-(.052+.047*exert),.052+.047*exert),mo.y))-(.018+.048*exert)));
   col=mix(col,vec3(.98,.94,1.),exert*fill(length(vec2(mo.x-clamp(mo.x,-.074,.074),mo.y-.021))-.013));
#endif
#ifdef FACE_B
   float eye=sdEllipse(e,vec2(.055,.075*(1.-.85*shut)));
   col=mix(col,dark,fill(eye));
   col=mix(col,vec3(1.),fill(length(e-vec2(.018*side,.03))-.017)*(1.-shut));
   float by=.17+.05*shock-.03*squint,ang=.5*angry-.3*sad;
   col=mix(col,dark,fill(sdSeg(e,vec2(-.07,by+ang*-.07),vec2(.08,by+ang*.08))-.022));
#endif
#ifdef FACE_C
   float eye=sdEllipse(e,vec2(.1,.145*(1.-.85*shut)));
   vec3 iris=mix(vec3(.18,.32,.55),vec3(.05,.08,.18),smoothstep(.1,-.1,e.y));
   col=mix(col,iris,fill(eye));col=mix(col,dark,fill(eye)*fill(length(e-vec2(0.,-.01))-.05));
   col=mix(col,vec3(1.),fill(length(e-vec2(.035*side,.05))-.03)*(1.-shut));
   col=mix(col,dark,fill(abs(eye)-.012));
   float by=.2+.05*shock,ang=.4*angry;
   col=mix(col,dark,fill(sdSeg(e,vec2(-.09,by+ang*-.09),vec2(.1,by+.02+ang*.1))-.012));
#endif

#ifdef FACE_E
   p*=.8;q=vec2(abs(p.x),p.y);
   // "Gleam": tall capsule eyes with pupils that follow the look, crescent eyes when smiling,
   // floating tapered brows, a drawn mouth that becomes a grin, gritted teeth or a wobble.
   vec3 base=col;float sq=clamp(squint,0.,1.),hp=clamp(smile,0.,1.),open=1.-smoothstep(.4,.6,shut);
   vec2 ec=q-vec2(.27,.05);float er=mix(1.,1.18,shock);
   float slope=.9*angry-.7*sad;
   float lidT=.125*er-.085*sq-.045*angry+slope*ec.x;
   float lidB=-.125*er+.05*sq+.17*hp+hp*(.05-5.*ec.x*ec.x);
   float eyeIn=fill(max(sdEllipse(ec,vec2(.075,.125)*er),max(ec.y-lidT,lidB-ec.y)))*open;
   col=mix(col,dark,eyeIn);
   vec2 pc=ec-look*vec2(.035,.03)-vec2(0.,-.01);
   col=mix(col,base,eyeIn*fill(length(pc)-.046*mix(1.,.6,shock))*(1.-hp*.85));
   col=mix(col,dark,eyeIn*fill(length(pc-vec2(.017,.02))-.012));
   col=mix(col,dark,fill(sdPar(ec-vec2(0.,-.03),4.,.085)-.016)*(1.-open));
   vec2 b=q-vec2(.27,.25+.05*shock-.05*sq-.03*angry+.02*sad);float tilt=.9*angry-.8*sad;
   col=mix(col,dark,fill(stroke(vec2(b.x,b.y-tilt*b.x),-2.5+1.8*angry,.085,.022)));
   vec2 m=p-vec2(0.,-.27);
   float w=.07+.08*hp-.015*sad+.02*angry;
   if(hp>.25){float bot=-.1*hp*(1.-m.x*m.x/(w*w));
    float g=fill(max(abs(m.x)-w,max(m.y-.012,bot-m.y)));col=mix(col,dark,g);
    col=mix(col,vec3(.85,.3,.38),g*fill(sdEllipse(m-vec2(0.,-.05*hp),vec2(w*.45,.022*hp))));}
   else if(angry>.4){float r=fill(sdBox(m,vec2(.1,.034))-.01);col=mix(col,dark,r);
    col=mix(col,base,r*fill(min(abs(m.y)-.004,abs(fract(m.x*32.+.5)-.5)/32.-.0025)));}
   else if(talk>.05){col=mix(col,dark,fill(abs(sdEllipse(m+vec2(0.,.02*talk),vec2(.05,.045*talk+.004)))-.012));}
   else{float a=.9+2.5*hp-3.5*sad;vec2 mm=vec2(m.x,m.y+.012*sad*sin(m.x*60.));col=mix(col,dark,fill(stroke(mm,a,w,.016)));}
#endif
#ifdef FACE_F
   p*=.8;q=vec2(abs(p.x),p.y);
   // "Ring": outlined round eyes with a dot pupil, block brows, chunky mouth; a smile turns the eyes into arches.
   vec3 base=col;float sq=clamp(squint,0.,1.),hp=clamp(smile,0.,1.),open=1.-smoothstep(.4,.6,shut);
   vec2 ec=q-vec2(.3,.04);float R=.105*mix(1.,1.15,shock);
   float top=R+.03-.075*sq-.06*angry+(.9*angry-.8*sad)*ec.x,bot=-R-.03+.075*sq+(R+.03)*hp;
   float keep=step(ec.y,top)*step(bot,ec.y);
   col=mix(col,dark,fill(abs(length(ec)-R)-.019)*keep*open);
   col=mix(col,dark,fill(max(abs(ec.y-top)-.017,length(ec)-R-.019))*open*step(.15,sq+angry+sad));
   vec2 pc=ec-look*vec2(.045,.035)-vec2(.0,-.005);
   col=mix(col,dark,fill(length(pc)-mix(.045,.026,shock))*keep*open*(1.-hp));
   col=mix(col,dark,fill(sdSeg(ec,vec2(-R,-.01),vec2(R,-.01))-.019)*(1.-open));
   vec2 b=q-vec2(.3,.22+.05*shock-.045*sq-.035*angry+.02*sad);b.y-=(.85*angry-.75*sad)*b.x;
   col=mix(col,dark,fill(sdBox(b,vec2(.1,.022))-.01));
   vec2 m=p-vec2(0.,-.28);
   if(hp>.3){float g=fill(max(length(m)-.12*hp,m.y-.01));col=mix(col,dark,g);col=mix(col,vec3(.85,.3,.38),g*fill(length(m-vec2(0.,-.1*hp))-.055*hp));}
   else if(talk>.05){col=mix(col,dark,fill(sdEllipse(m,vec2(.06,.05*talk+.004))));}
   else{float w=.065+.04*angry-.01*sad,a=2.*hp-3.*sad;
    vec2 mm=vec2(m.x,m.y-angry*.022*(abs(fract(m.x*11.)-.5)*4.-1.));col=mix(col,dark,fill(sdPar(mm,a,w)-.02));}
#endif
#ifdef FACE_G
   p*=.8;q=vec2(abs(p.x),p.y);
   // "Blade": sharp almond eyes with coloured irises, a lash line with an outer flick, slash brows, small mouth.
   vec3 base=col;float sq=clamp(squint,0.,1.),hp=clamp(smile,0.,1.),open=1.-smoothstep(.4,.6,shut);
   vec2 ec=q-vec2(.29,.03);ec.y-=(.22+.45*angry-.55*sad)*ec.x;
   float hw=.13,hh=.075*mix(1.,1.25,shock)*(1.-.45*sq),k=clamp(1.-ec.x*ec.x/(hw*hw),0.,1.);
   float yu=hh*pow(k,.75)-.02*angry*step(ec.x,0.),yl=-hh*.85*k+hh*1.25*hp*k;
   float eyeIn=fill(max(abs(ec.x)-hw,max(ec.y-yu,yl-ec.y)))*open;
   col=mix(col,dark,eyeIn);
   vec2 pc=ec-look*vec2(.04,.03);
   float ir=fill(length(pc)-.062);
   col=mix(col,mix(vec3(.16,.62,.78),vec3(.03,.14,.26),smoothstep(-.05,.05,pc.y)),eyeIn*ir);
   col=mix(col,vec3(.02,.03,.06),eyeIn*fill(length(pc)-.026*mix(1.,.7,shock)));
   col=mix(col,vec3(1.),eyeIn*(fill(length(pc-vec2(.022,.024))-.014)+fill(length(pc-vec2(-.02,-.025))-.007)));
   float lash=fill(max(abs(ec.y-yu)-.016*(1.-.5*abs(ec.x)/hw),abs(ec.x)-hw*1.04))*open;
   lash+=fill(sdSeg(ec,vec2(hw*.95,yu+.002),vec2(hw+.045,.045))-.011)*open;
   col=mix(col,dark,clamp(lash,0.,1.));
   col=mix(col,dark,fill(sdPar(ec-vec2(0.,-.01),3.,hw)-.017)*(1.-open));
   vec2 b0=vec2(.17,.19-.085*angry+.075*sad-.035*sq+.06*shock),b1=vec2(.41,.21+.05*angry-.05*sad-.03*sq+.05*shock);
   float bk=clamp((q.x-b0.x)/(b1.x-b0.x),0.,1.);
   col=mix(col,dark,fill(sdSeg(q,b0,b1)-.024*(1.-.7*bk)));
   vec2 m=p-vec2(0.,-.3);
   if(hp>.3){float w=.07;float g=fill(max(abs(m.x)-w,max(m.y-.008,-.06*hp*(1.-m.x*m.x/(w*w))-m.y)));col=mix(col,dark,g);}
   else if(angry>.4){float g=fill(sdBox(m,vec2(.07-.03*clamp(-m.y/.04,0.,1.)*0.,.03))-.01);col=mix(col,base*.5+vec3(.25,.05,.08),g);col=mix(col,dark,g*step(.01,m.y));col=mix(col,dark,fill(abs(sdBox(m,vec2(.07,.03))-.01)-.008));}
   else if(talk>.05){col=mix(col,dark,fill(sdEllipse(m,vec2(.04,.04*talk+.004))));}
   else{float a=1.5*hp-4.*sad,w=.045+.01*sad;col=mix(col,dark,fill(sdPar(vec2(m.x,m.y-.01*sad*sin(m.x*70.)),a,w)-.014));}
#endif
#ifdef FACE_H
   p*=.8;q=vec2(abs(p.x),p.y);
   // "Brow": small dot eyes, big expressive brows that carry the emotion, one bold mouth stroke,
   // plus marks: blush lines on a smile, a tear on sadness, an anger cross on rage.
   float sq=clamp(squint,0.,1.),hp=clamp(smile,0.,1.),open=1.-smoothstep(.4,.6,shut);
   vec2 ec=q-vec2(.25,.0);vec2 pc=ec-look*.03;float r=.043*mix(1.,1.3,shock);
   float eyeD=sdEllipse(pc,vec2(r,r*(1.-.65*sq)));
   eyeD=mix(eyeD,sdPar(ec-vec2(0.,-.01),-7.,.055)-.017,step(.5,hp));
   eyeD=mix(eyeD,sdSeg(ec,vec2(-.055,-.005),vec2(.055,-.005))-.015,1.-open);
   col=mix(col,dark,fill(eyeD));
   vec2 b=q-vec2(.25,.17+.08*shock-.06*sq-.05*angry+.04*sad);b.y-=(1.15*angry-1.05*sad)*b.x;
   col=mix(col,dark,fill(stroke(b,-2.2+1.6*sq+2.2*angry+.8*sad,.12,.042)));
   vec2 m=p-vec2(0.,-.27);
   if(talk>.05)col=mix(col,dark,fill(sdEllipse(m,vec2(.06,.05*talk+.004))));
   else{float a=5.*hp-4.5*sad+.5,w=.06+.07*hp+.02*angry;
    vec2 mm=vec2(m.x,m.y+.035*sad-angry*.02*(abs(fract(m.x*12.)-.5)*4.-1.));col=mix(col,dark,fill(stroke(mm,a,w,.022)));}
   if(hp>.3){vec2 c=q-vec2(.4,-.12);for(int i=0;i<3;i++){float x=float(i)*.03-.03;col=mix(col,vec3(1.,.5,.6),hp*fill(sdSeg(c,vec2(x-.008,-.02),vec2(x+.012,.02))-.008));}}
   if(sad>.4){vec2 tq=vec2(p.x-.31,p.y+.09);float drop=min(length(tq)-.022,sdSeg(tq,vec2(0.,0.),vec2(0.,.045))-.006);col=mix(col,vec3(.55,.8,1.),fill(drop)*step(0.,p.x)*sad);}
   if(angry>.4&&p.x>0.){vec2 v=p-vec2(.42,.33);v=abs(v);
    float vein=min(sdSeg(v,vec2(.012,.03),vec2(.012,.06)),sdSeg(v,vec2(.03,.012),vec2(.06,.012)))-.009;col=mix(col,vec3(1.,.35,.35),fill(vein)*angry);}
#endif

#ifdef FACE_I
   // "Amber": round eyes with a white of the eye, big amber irises, a lid crease, long tapered brows.
   {vec3 base=col;float sq=clamp(squint,0.,1.);
   vec2 e=q-vec2(.3,.03);
   col=richEye(col,dark,e,vec2(.115,.1),vec3(1.,.72,.25),vec3(.45,.18,.05),.072,1.,0,0.,.02);
   col=mix(col,mix(col,dark,.55),fill(stroke(e-vec2(0.,.13-.05*sq-.03*angry),-2.,.09,.006))*(1.-clamp(blink,0.,1.)));
   vec2 b=q-vec2(.3,.29+.05*shock-.06*sq-.045*angry+.025*sad);b.y-=(.95*angry-.85*sad)*b.x;
   col=mix(col,dark,fill(stroke(b,-1.8+1.5*angry+.6*sq,.12,.026)));
   col=richMouth(col,dark,base,p-vec2(0.,-.29),.075);}
#endif
#ifdef FACE_J
   // "Violet": cool half-lidded eyes (permanent heavy lid), violet irises filling the eye, straight thin brows, under-eye line.
   {vec3 base=col;float sq=clamp(squint,0.,1.);
   vec2 e=q-vec2(.3,.02);
   col=richEye(col,dark,e,vec2(.125,.11),vec3(.78,.55,1.),vec3(.2,.08,.38),.11,0.,0,.35,.026);
   col=mix(col,mix(col,dark,.5),fill(stroke(e-vec2(.01,-.155+.03*clamp(smile,0.,1.)),3.,.07,.005))*(1.-clamp(blink,0.,1.)));
   vec2 b=q-vec2(.31,.26+.05*shock-.05*sq-.04*angry+.03*sad);b.y-=(1.*angry-.9*sad+.12)*b.x;
   col=mix(col,dark,fill(sdSeg(b,vec2(-.11,0.),vec2(.12,0.))-.018*(1.-.5*clamp((b.x+.11)/.23,0.,1.))));
   col=richMouth(col,dark,base,p-vec2(0.,-.3),.065);}
#endif
#ifdef FACE_K
   // "Bolt": big round light-blue eyes with a lightning-bolt highlight (our mark), ring outline, rounded bean brows.
   {vec3 base=col;float sq=clamp(squint,0.,1.);
   vec2 e=q-vec2(.29,.04);
   col=richEye(col,dark,e,vec2(.11,.13),vec3(.55,.86,1.),vec3(.04,.16,.42),.1,0.,1,0.,.022);
   vec2 b=q-vec2(.29,.31+.05*shock-.06*sq-.045*angry+.03*sad);b.y-=(.9*angry-.85*sad)*b.x;
   col=mix(col,dark,fill(stroke(b,-3.+2.4*angry+.8*sq,.075,.036)));
   // mouth: the original Descent mouth (as in FACE_D): small, opens with effort and speech
   float ex=clamp(angry*.8+talk*.7,0.,1.);
   vec2 mo=vec2(P.x,P.y+.313-.65*P.x*P.x-.12*smile*P.x*P.x*4.+.05*sad*P.x*P.x*4.);
   col=mix(col,dark,fill(length(vec2(mo.x-clamp(mo.x,-(.052+.047*ex),.052+.047*ex),mo.y))-(.018+.048*ex)));
   col=mix(col,vec3(.98,.94,1.),ex*fill(length(vec2(mo.x-clamp(mo.x,-.074,.074),mo.y-.021))-.013));}
#endif
#if defined(FACE_A)||defined(FACE_B)||defined(FACE_C)
   // Mouth: a wide line (style B); smile bends it; anger = clean zigzag; talk opens a dark shape.
   vec2 m=p-vec2(0.,-.29);
   float w=.17-.04*talk+.03*smile;
   float curve=(smile*.9-sad*.7)*m.x*m.x*4.;
   float zz=angry*.022*(abs(fract(m.x*14.)-.5)*4.-1.);
   float lineD=sdSeg(vec2(m.x,m.y-curve-zz),vec2(-w,0.),vec2(w,0.))-.016;
   float open=sdEllipse(m+vec2(0.,.035*talk),vec2(w*.75,.07*talk+.001));
   col=mix(col,dark,fill(talk>.05?min(lineD,open):lineD));
   col=mix(col,vec3(.62,.2,.25),fill(sdEllipse(m+vec2(0.,.07*talk),vec2(w*.4,.03*talk+.001)))*step(.2,talk));
#endif
   // sweat drop / worry lines live in the scene, not here
  }
#ifdef SCAR
  if(P.z>.2){vec2 sp=(P.xy/1.22-vec2(-.36,.06))*vec2(1.,1.);sp=vec2(sp.x*.95-sp.y*.25,sp.x*.25+sp.y*.95);
   float sc=sdBolt(sp*vec2(1.6,.95));col=mix(col,vec3(.55,.2,.3),fill(sc+.006)*(1.-fill(sc+.02))*.0+fill(sc)*.0);
   col=mix(col,dark,fill(abs(sc+.004)-.011));}
#endif
#ifdef BOLT
  // our mark: a dark lightning bolt on the upper left of the skull (replaces any hair curl)
  vec3 bp=normalize(P);
  if(dot(bp,normalize(vec3(-.55,.62,.56)))>.75){
   vec3 bz=normalize(vec3(-.55,.62,.56)),bx=normalize(cross(vec3(0.,1.,0.),bz)),by=cross(bz,bx);
   vec2 b=vec2(dot(bp,bx),dot(bp,by))*.62;
   col=mix(col,dark,fill(sdBolt(b)));
  }
#endif
  return col;
 }`
export function cel(o={}){
 const U={...LIGHT,lit:{value:new T.Color(o.lit||'#f1f0fb')},shade:{value:new T.Color(o.shade||'#8d86c4')},ink:{value:new T.Color(o.ink||'#100d22')},faceInk:{value:new T.Color(o.faceInk||o.ink||'#100d22')},muscle:{value:1},
  blink:{value:0},angry:{value:0},shock:{value:0},sad:{value:0},smile:{value:0},squint:{value:0},talk:{value:0},look:{value:new T.Vector2()}}
 const mat=new T.ShaderMaterial({uniforms:U,defines:o.defines||{},
  vertexShader:`attribute vec3 chart;varying vec3 vN,vW,vP,vQ,vV;
  void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vP=position;vQ=chart;
   vec4 mv=viewMatrix*w;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform vec3 keyDir,keyColor,rimDir,rimColor,shadeTint,lit,shade,ink,faceInk;uniform float muscle,rimAmount,blink,angry,shock,sad,smile,squint,talk;uniform vec2 look;
  varying vec3 vN,vW,vP,vQ,vV;
  float penLine(vec2 p,vec2 a,vec2 b,float t){vec2 ab=b-a;float k=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.);float aa=clamp(fwidth(p.y),.001,.05);float w=t*(.16+.84*sin(k*3.14159));return 1.-smoothstep(w-aa*.55,w+aa*.55,length(p-a-k*ab));}
  ${FACE}
  void main(){
   vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
   vec3 camDir=normalize(cameraPosition-vW);float facing=abs(dot(camDir,n));
   float lum=dot(n,keyDir);
   vec3 col=mix(shade,lit*keyColor,smoothstep(-.04,.04,lum));
   col+=lit*.06*smoothstep(.55,.62,lum);
   // scene-coloured rim on the side that faces the back light
   float rim=smoothstep(.62,.8,1.-facing)*smoothstep(-.1,.35,dot(n,rimDir));
   col=mix(col,rimColor*1.05,rim*rimAmount);
   col=mix(ink,col,smoothstep(.05,.13,facing));
   vec2 q2=vec2(vQ.x,vQ.z*3.);float mark=0.;
#ifdef LEG
   mark=penLine(q2,vec2(-.52,.91),vec2(-.26,1.17),.027)+penLine(q2,vec2(-.26,1.17),vec2(.28,1.21),.021)+penLine(q2,vec2(.54,1.27),vec2(.42,1.73),.023)+penLine(q2,vec2(.36,1.84),vec2(.21,2.34),.017)+penLine(q2,vec2(-.6,2.67),vec2(-.31,2.78),.022);
#endif
#ifdef ARM
   mark=penLine(q2,vec2(-.5,1.18),vec2(.18,1.30),.024)+penLine(q2,vec2(.16,1.32),vec2(.45,1.07),.021)+penLine(q2,vec2(-.6,1.51),vec2(-.41,1.77),.025)+penLine(q2,vec2(-.41,1.77),vec2(-.27,2.34),.019);
#endif
#ifdef SLEEVE
   mark=penLine(q2,vec2(-.73,.94),vec2(-.43,2.25),.03)+penLine(q2,vec2(.38,1.32),vec2(.68,1.95),.025);
#endif
#ifdef PALM
   mark=penLine(q2,vec2(-.42,1.),vec2(.04,1.66),.035)+penLine(q2,vec2(-.52,1.94),vec2(.51,1.77),.032);
#endif
#ifdef BORDER
   col=mix(col,shade,.35);
#endif
   col=mix(col,ink,.55*muscle*clamp(mark,0.,1.));
#ifdef PORTRAIT
   col=face(col,vP,faceInk);
#endif
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`})
 return mat
}
// Inverted hull: same geometry, back faces pushed out along the view-space normal by a constant pixel width.
export function outlineMat(color='#0a0818',scale=1){
 return new T.ShaderMaterial({uniforms:{pxWorld:LIGHT.pxWorld,inkWidth:LIGHT.inkWidth,color:{value:new T.Color(color)},k:{value:scale}},side:T.BackSide,
  vertexShader:`uniform float pxWorld,inkWidth,k;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);
   float w=inkWidth*k*pxWorld*max(-mv.z,.05);mv.xyz+=n*w;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform vec3 color;void main(){gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`})
}
// After a character is built: share the light uniforms (clones copied them) and add ink hulls.
export function finish(root,o={}){
 const meshes=[];root.traverse(m=>{if(m.isMesh&&!m.userData.noInk)meshes.push(m)})
 for(const m of meshes){
  const mat=m.material
  if(mat.isShaderMaterial&&mat.uniforms.keyDir)for(const k in LIGHT)mat.uniforms[k]=LIGHT[k]
  if(o.ink!==false&&(mat.isShaderMaterial||o.all)){const h=new T.Mesh(m.geometry,outlineMat(o.inkColor,o.inkScale||1));h.userData.noInk=true;h.frustumCulled=false;m.add(h)}
 }
}
// Per-frame: keep the outline width in pixels for this camera.
export function lightFrame(cam,H){LIGHT.pxWorld.value=2*Math.tan(cam.fov*Math.PI/360)/H}
