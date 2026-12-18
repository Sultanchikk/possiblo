import {T,box,ball,mesh,tube,group,light,PI,V,sin,cos,min,max} from './mesh.mjs'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const tire='#111120',trim='#171927',chrome='#aab6d0'
function coat(color,glass=false){
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{base:{value:new T.Color(color)},windowTint:{value:glass?1:0}},
 vertexShader:`varying vec3 P,N;void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:`uniform vec3 base;uniform float windowTint;varying vec3 P,N;
 void main(){vec3 n=normalize(N),v=normalize(cameraPosition-P);if(dot(n,v)<0.)n=-n;
 vec3 r=reflect(-v,n);float fres=pow(1.-abs(dot(v,n)),3.);
 float y=r.y+.028*P.y;
 float panes=step(.16,fract((P.x+r.x*4.)*.95));
 float band=smoothstep(-.12,.18,y)*(1.-smoothstep(.26,.45,y));
 vec3 street=vec3(.54,.24,.12)*panes*band;
 float key=smoothstep(-.3,.65,dot(n,normalize(vec3(.36,1.,-.6))));
 vec3 paint=base*(.19+key*.62)+vec3(.009,.011,.026);
 vec3 high=vec3(.32,.46,.82)*smoothstep(.12,.88,y)+street;
 vec3 col=paint+high*(.14+.6*windowTint+fres*.74)+vec3(.3,.45,.56)*fres*.43;
 col+=vec3(1.,.76,.5)*exp(-abs(y-.43)*67.)*.75;
 gl_FragColor=vec4(mix(col,vec3(.055,.073,.16),smoothstep(6.,32.,distance(P,cameraPosition))),1.);}`})
}
function bake(g){
 g.updateMatrixWorld(true);let by=new Map()
 g.traverse(o=>{if(!o.isMesh)return
 let b=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 b.applyMatrix4(o.matrixWorld);b.deleteAttribute('uv')
 if(!by.has(o.material))by.set(o.material,[])
 by.get(o.material).push(b)
 })
 g.clear()
 for(let [m,geos] of by){mesh(g,mergeGeometries(geos),m);geos.forEach(b=>b.dispose())}
}
function skin(g,m,rings){
 const verts=[],idx=[]
 rings.forEach(([x,h,w,belt],j)=>{
 let row=[[0,h],[w*.63,h-.008],[w*.89,h-.045],[w,belt],[w*.986,.45],[w*.923,.25],[0,.235]]
 row=row.concat(row.slice(1,-1).reverse().map(([z,y])=>[-z,y]))
 for(let k=0;k<12;k++){
 let [z,y]=row[k],i=12*j+k,next=12*j+(k+1)%12;verts.push(x,y,z)
 if(j)idx.push(i-12,i,next,next,next-12,i-12)
 }
 })
 for(let j of [0,rings.length-1])for(let i=1;i<11;i++)idx.push(j*12,j*12+i,j*12+i+1)
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals()
 mesh(g,geo,m)
}
function wheel(p,x,s){
 let w=group(p,x,.35,.91*s)
 for(let [r,z,m,d] of [[.348,0,tire,.19],[.249,.099,trim,.022],[.194,.11,'#5e657d',.018],[.089,.13,trim,.04],[.044,.155,chrome,.014]]){
 mesh(w,new T.CylinderGeometry(r,r,d,32),m,0,0,s*z).rotation.x=PI/2
 }
 for(let [r,t,m] of [[.32,.027,tire],[.244,.012,chrome],[.212,.013,'#42465d']])mesh(w,new T.TorusGeometry(r,t,7,32),m,0,0,.117*s)
 box(w,'#c84225',.148,0,.118*s,.062,.155,.028)
 for(let j=0;j<10;j++){
 const f=group(w);f.rotation.z=j*.2*PI
 box(f,j%2?'#5e647b':chrome,0,.156,.13*s,.032,.164,.019).rotation.z=j%2?.14:-.14
 if(j%2===0)ball(f,chrome,0,.065,.153*s,.011)
 }
 mesh(w,new T.TorusGeometry(.376,.031,6,32,PI+.48),trim,0,0,.021*s).rotation.z=-.24
}
export function motor(index){
 let g=new T.Group(),wagon=index%3===0,coupe=index%3===1
 const m=coat(['#bd3935','#247886','#d18833','#5456a5','#b2bacc','#893a58','#304168'][index]),glass=coat('#111e38',true)
 const H=wagon?1.57:coupe?1.285:1.41,rear=wagon?-1.64:coupe?-.76:-.98,front=coupe?.23:.43
 skin(g,m,[[-2.23,.8,.73,.61],[-2.15,.92,.86,.65],[-1.83,.983,.922,.7],[-1.42,1,.934,.716],[-.61,.94,.912,.714],[.61,.916,.912,.692],[1.32,.884,.94,.697],[1.77,.832,.908,.64],[2.16,.744,.8,.57],[2.22,.62,.723,.51]])
 const back=wagon?-2.05:-1.84
 const rows=[[back,.946,.79],[rear,H-.076,.683],[rear+.24,H,.68],[front-.25,H,.676],[front,H-.036,.667],[1.18,.88,.806]]
 function panel(points,m){
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));geo.setIndex([0,1,2,2,3,0]);geo.computeVertexNormals();mesh(g,geo,m)
 }
 for(let j=0;j<rows.length-1;j++){
 let [x,y,z]=rows[j],[a,b,c]=rows[j+1]
 panel([[x,y,-z],[x,y,z],[a,b,c],[a,b,-c]],j===0||j===4?glass:m)
 for(let s of [-1,1])panel([[x,y,z*s],[a,b,c*s],[a,.875,.837*s],[x,.875,.837*s]],glass)
 }
 for(let s of [-1,1]){
 let L=(a,r,c)=>tube(g,c,a.map(([x,y,z])=>[x,y,s*z]),r,Math.max(4,a.length*2))
 L(rows.map(([x,y,z])=>[x,y,z]),.039,m)
 L([[back,.94,.81],[-.48,.938,.853],[1.18,.888,.834]],.019,chrome)
 L([[rear,.954,.83],[rear,H-.083,.677]],.048,m)
 L([[-.286,.925,.83],[-.334,H-.012,.681]],.042,trim)
 L([[-.27,.267,.911],[-.286,.58,.922],[-.29,.908,.847]],.009,trim)
 L([[.88,.27,.923],[1.017,.718,.944],[1.02,.893,.854]],.008,trim)
 L([[-1.92,.728,.917],[-.3,.747,.925],[1.32,.726,.938],[2,.667,.847]],.011,chrome)
 for(let j of [-.98,-.044])box(g,chrome,j,.781,.908*s,.187,.032,.032)
 L([[.81,.931,.815],[.914,.997,1.012]],.035,trim)
 ball(g,m,.874,1.025,1.019*s,.126,.065,.084)
 box(g,'!#ebd2a7',.952,1.019,1.063*s,.09,.012,.027)
 box(g,trim,0,.265,.907*s,2.11,.073,.076)
 for(let x of [1.415,-1.422])wheel(g,x,s)
 // Hooked running lights, indicator, rear reflector and paired exhausts
 L([[2.19,.614,.369],[2.182,.65,.65],[2.074,.679,.782],[1.861,.703,.87]],.073,trim)
 L([[2.231,.615,.378],[2.232,.63,.655],[2.083,.668,.848],[1.904,.693,.89]],.021,'!#d7edff')
 ball(g,'!#fffce2',2.223,.666,.557*s,.033,.042,.071)
 L([[-2.209,.735,.253],[-2.211,.737,.65],[-2.12,.75,.823],[-1.94,.776,.9]],.077,'#681630')
 L([[-2.266,.756,.253],[-2.261,.756,.688],[-2.104,.775,.89],[-1.958,.793,.914]],.025,'!#ff473a')
 L([[-2.257,.704,.46],[-2.252,.709,.728]],.012,'!#ffb35a')
 mesh(g,new T.CylinderGeometry(.064,.064,.16,16),chrome,-2.19,.243,.59*s).rotation.z=PI/2
 mesh(g,new T.CylinderGeometry(.052,.052,.013,16),trim,-2.274,.243,.59*s).rotation.z=PI/2
 }
 box(g,trim,2.209,.433,0,.066,.297,1.19)
 for(let j=-6;j<=6;j++)box(g,'#475267',2.247,.437,j*.084,.02,.224,.016)
 for(let x of [-2.24,2.263]){
 box(g,'#b4b7c9',x,.476,0,.035,.127,.49)
 for(let j=-3;j<=3;j++)box(g,trim,x*1.01,.474,j*.052,.012,.065,.02)
 }
 box(g,trim,0,.211,0,4.04,.11,1.54)
 if(coupe||wagon)box(g,m,wagon?-1.72:-2.02,wagon?H-.064:1.006,0,.29,.046,1.58)
 for(let s of [-1,1]){
 tube(g,'#5c6173',[[-2.22,.19,.592*s],[-1.28,.17,.47*s],[-.65,.163,s*.02],[1.53,.176,0]],.04)
 box(g,'#383e52',-.94,.161,s*.61,1.08,.071,.26)
 box(g,'#31324a',.04,.14,s*.74,3.26,.053,.084)
 for(let j=-4;j<=4;j++)box(g,'#494864',1.24+j*.07,.137,s*.41,.023,.05,.53)
 }
 bake(g)
 for(let s of [-1,1]){
 light(g,'#bbdfff',2.27,.646,.602*s,.45,.68)
 light(g,'#ff3021',-2.24,.726,.575*s,.39,.53)
 }
 return g
}
