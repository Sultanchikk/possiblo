import {spawnSync} from 'node:child_process'
import {mkdirSync} from 'node:fs'
function run(cmd,args){
 const r=spawnSync(cmd,args,{stdio:'inherit',env:{...process.env,STYLE:'E'}})
 if(r.error)throw r.error
 if(r.status!==0)process.exit(r.status??1)
}
mkdirSync('review',{recursive:true})
const frames=[0,21,22,35,41,74,75,85,110,111,134,179,89,89,89]
const times=frames.map((f,i)=>String(f/30)+(i<12?'':'@'+[0,1.57,2.5][i-12]))
run(process.execPath,['render3d.mjs','zero','--stills','review',...times])
const sources=times.flatMap(t=>['-i','review/t_'+t+'.png'])
const grid=frames.map((_,i)=>'['+i+':v]scale=400:225[v'+i+'];').join('')+
 frames.map((_,i)=>'[v'+i+']').join('')+'xstack=inputs=15:layout='+
 frames.map((_,i)=>400*(i%3)+'_'+225*Math.floor(i/3)).join('|')
run('ffmpeg',['-v','error','-y',...sources,'-filter_complex',grid,'-frames:v','1','review/board.jpg'])
