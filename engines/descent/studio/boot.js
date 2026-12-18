// Page entry: builds the scene and exposes a deterministic seek(t) for the renderer.
import {build} from '@scene'
const canvas=document.getElementById('view')
const params=new URLSearchParams(location.search)
const scene=build(canvas,{quality:params.get('q')||'final'})
window.SCENE={duration:scene.duration,fps:scene.fps||30,cues:scene.cues||null}  // cues: [[t,name],...] sound events (tools/cues_from_scene.mjs)
window.seek=t=>{scene.draw(+t);canvas.dataset.t=String(t);return true}
window.QA=()=>scene.qa?scene.qa():null
window.seek(0)
canvas.dataset.ready='1'
