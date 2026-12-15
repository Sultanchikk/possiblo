import * as Paint from 'three';

// Applied only to opted-in Lambert surfaces. Keep the previous vertex pipeline,
// including the cloth transform, skinning, morphs and instance matrices.
export class ToonMaterial {
  private seen=new WeakSet<Paint.Material>();
  private u={
    inkShadow:{value:new Paint.Color('#5C627A')},
    inkSun:{value:new Paint.Color('#d5eeff')},
    inkWarm:{value:0}, inkBand:{value:.65}, inkPeriod:{value:.53},
    inkEdge:{value:.24}, inkRim:{value:.44}
  };
  mood(warm:boolean,band:number,period:number,edge:number,rim:number){
    const u=this.u;
    u.inkShadow.value.set(warm?'#8C584C':'#5C627A');
    u.inkSun.value.set(warm?'#ffcf88':'#badeff');
    u.inkWarm.value=Number(warm);
    u.inkBand.value=band;u.inkPeriod.value=period;u.inkEdge.value=edge;u.inkRim.value=rim;
  }
  attach(root:Paint.Object3D){
    root.traverse(obj=>{
      if(!(obj instanceof Paint.Mesh))return;
      for(const mat of Array.isArray(obj.material)?obj.material:[obj.material]){
        if(!(mat instanceof Paint.MeshLambertMaterial)||this.seen.has(mat))continue;
        this.seen.add(mat);
        const uniforms=this.u,previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
        mat.customProgramCacheKey=()=>key+'-episode-ink-v1';
        mat.onBeforeCompile=function(shader,renderer){
          previous.call(this,shader,renderer);
          Object.assign(shader.uniforms,uniforms);
          const actor=!!shader.uniforms.uBase;
          shader.fragmentShader=`
            uniform vec3 inkShadow,inkSun;
            float paperHash(vec3 p){
              p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
              return fract((p.x+p.y)*p.z);
            }
            float wash(vec3 p){
              vec3 i=floor(p),f=smoothstep(0.,1.,fract(p));
              vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
              return mix(mix(mix(paperHash(i),paperHash(i+x),f.x),mix(paperHash(i+y),paperHash(i+x+y),f.x),f.y),
                         mix(mix(paperHash(i+z),paperHash(i+x+z),f.x),mix(paperHash(i+y+z),paperHash(i+x+y+z),f.x),f.y),f.z);
            }
            uniform float inkWarm,inkBand,inkPeriod,inkEdge,inkRim;
          `+shader.fragmentShader.replace('#include <opaque_fragment>',`
            {
              vec3 basePaint=${actor?'uBase * diffuseColor.rgb':'diffuseColor.rgb'};
              vec3 n=normalize(normal);
              vec3 wn=n*mat3(viewMatrix);
              vec3 world=cameraPosition-vViewPosition*mat3(viewMatrix);
              vec3 direction=normalize(mix(vec3(.57,-.71,.63),vec3(-.72,.54,.41),inkWarm));
              float nl=dot(wn,direction);
              float aa=min(.015,max(.003,fwidth(nl)*.45));
              float tone=smoothstep(inkEdge-aa,inkEdge+aa,nl);
              // Orthographic cookie. Both basis vectors are perpendicular to the key.
              vec3 side=normalize(cross(direction,vec3(0.,0.,1.)));
              vec3 up=cross(side,direction);
              float v=dot(world,up)/inkPeriod+.31;
              float u=dot(world,side)/2.25+.29;
              float dy=clamp(fwidth(v),.004,.12),dx=clamp(fwidth(u),.002,.035);
              float slat=1.-smoothstep(.253-dy,.253+dy,abs(fract(v)-.5));
              float frame=smoothstep(.025-dx,.025+dx,abs(fract(u)-.5));
              float sun=slat*frame*inkBand;
              // Keep dark skin readable without a grazing cookie closing into a disk.
              ${actor?"if(max(max(uBase.r,uBase.g),uBase.b)<.035){sun=0.;basePaint+=vec3(.012,.014,.021);}":""}
              vec3 shade=basePaint*(vec3(.22)+inkShadow*1.06)+inkShadow*.013;
              vec3 light=basePaint*mix(vec3(.81,.91,1.09),vec3(1.09,.87,.73),inkWarm);
              vec3 pigment=mix(shade,light,tone);
              ${actor?'':'pigment*=.87+.18*wash(world*4.)+.10*wash(world*vec3(9.,68.,75.))+.06*wash(world*vec3(80.,88.,7.));'}
              pigment*=1.-inkBand*.24;
              pigment=mix(pigment,basePaint*(.64+inkSun*.86)+inkSun*.047,
                 sun*(.43+.57*step(-.05,nl)));
              float fr=pow(clamp(1.-abs(dot(n,normalize(vViewPosition))),0.,1.),4.);
              float rim=smoothstep(.27,.36,fr)*inkRim*(.18+.82*step(.08,nl));
              outgoingLight=pigment+inkSun*rim*${actor?'0.19':'0.035'};
            }
            #include <opaque_fragment>`);
        };
        mat.needsUpdate=true;
      }
    });
  }
}
