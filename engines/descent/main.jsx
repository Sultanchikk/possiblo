import React,{useRef,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Player} from '@remotion/player'
import {useCurrentFrame,useVideoConfig,Composition,registerRoot} from 'remotion'
import {build} from './scene'
export function Shot(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),ref=useRef(),scene=useRef()
 useLayoutEffect(()=>{scene.current=build(ref.current);return()=>scene.current.destroy()},[])
 useLayoutEffect(()=>{
 const orbit=document.getElementById('orbit')
 const inspect=document.getElementById('model'),zoom=document.getElementById('zoom')
 const clock=frame<=318?frame:frame<408?318+(frame-318)*75/45:frame+60
 const update=()=>{scene.current.draw(clock/fps,Number(orbit?.value||0)*Math.PI/180,inspect?.checked,Number(zoom?.value||1));ref.current.dataset.frame=frame}
 update()
 const controls=[orbit,inspect,zoom]
 controls.forEach(el=>el?.addEventListener('input',update))
 return()=>controls.forEach(el=>el?.removeEventListener('input',update))
 },[frame,fps])
 return <canvas ref={ref} width={1280} height={720}/>
}
const config={component:Shot,durationInFrames:684,fps:60}
if(document.getElementById('studio')){
 const ref=React.createRef()
 createRoot(document.getElementById('studio')).render(<Player ref={ref} {...config} compositionWidth={1280} compositionHeight={720} controls loop style={{width:'100%'}}/>)
 window.halt=()=>ref.current.pause()
 window.seek=f=>ref.current.seekTo(f)
}else registerRoot(()=> <Composition {...config} width={1280} height={720} id="Descent"/>)
