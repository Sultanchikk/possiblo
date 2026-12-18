import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3,Box3} from 'three'
import {inspect,plan,direct,audit,sweep} from './index.mjs'
import quality from './quality.cjs'
const v=(...a)=>new Vector3(...a),cam=new PerspectiveCamera()
const cards=[{name:'reaction',type:'portrait',az:0,end:30,reason:'Hold the eyes'}]
const track=()=>({at:v(),height:.6})
const apply=direct(cam,cards,30,track)
assert.ok(audit(cam,cards,30,i=>apply(i).p).pass)
assert.throws(()=>plan(cards,31))
assert.throws(()=>plan([{...cards[0],reason:''}],30))
const obstacle={id:'post',box:new Box3(v(-.08,-.3,.6),v(.08,.3,1.1))}
const blocked=f=>({...track(),blockers:f===17?[obstacle]:[]})
const reroute=direct(cam,cards,30,blocked)
reroute(0);const first=cam.position.clone()
assert.ok(Math.abs(first.x)>.2)
reroute(17);assert.ok(first.distanceTo(cam.position)<1e-6)
assert.throws(()=>direct(cam,[{...cards[0],options:[0]}],30,blocked),/OCCLUDED/)
apply(0)
const bad=p=>inspect(cam,cards[0],p).errors
assert.ok(bad({at:v(8,0,0),height:.2}).includes('UNSAFE_ANCHOR'))
assert.ok(bad({at:v(0,0,8),height:.2}).includes('BEHIND_OR_INVALID'))
assert.ok(bad({at:v(),height:3}).includes('SCALE'))
assert.ok(sweep(v(-1,0,0),v(1,0,0),v(),v(),.2)<0)
const pair=x=>({...track(),pairs:[{id:'fist/head',a:v(x,0,0),b:v(),r:.2}]})
assert.match(inspect(cam,cards[0],pair(1),inspect(cam,cards[0],pair(-1))).errors.join(),/PENETRATION/)
const p=pair(1);p.pairs[0].touch=true
assert.match(bad(p).join(),/MISSED_CONTACT/)
const frame={width:1920,height:1080,sd:40,edge:6,tiles:Array(144).fill(50)}
assert.equal(quality.judge(frame,frame),undefined)
for(const [delta,why] of [[{width:1280},'RESOLUTION'],[{sd:0},'FLAT_OR_BLANK'],[{edge:3},'LOST_DETAIL'],[{tiles:Array(144).fill(96)},'VISUAL_CHANGE']])assert.equal(quality.judge({...frame,...delta},frame),why)
for(const r of [{pass:false},{fail:true},null,{pass:true,frames:30,shots:[]}])assert.throws(()=>quality.check(r,30))
console.log('PASS shot plan, rerouting, blocked path, framing, swept contact, resolution, detail, regression, missing QA')
