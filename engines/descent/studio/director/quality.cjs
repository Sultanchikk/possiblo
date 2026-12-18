// Runs on the final canvas. Sample at two spatial scales to distinguish
// global contrast from lost line work. No WebGL or Node dependencies here.
function measure(){
 const dst=document.createElement('canvas'),src=document.getElementById('view')
 dst.width=384;dst.height=216
 const ctx=dst.getContext('2d')
 ctx.drawImage(src,0,0,384,216)
 const d=ctx.getImageData(0,0,384,216).data
 let total=0,squares=0,edges=0
 const tiles=Array(144).fill(0),y=new Float32Array(384*216)
 for(let i=0;i<y.length;i++){
 const v=y[i]=.2126*d[4*i]+.7152*d[4*i+1]+.0722*d[4*i+2]
 total+=v;squares+=v*v
 const x=i%384,row=Math.floor(i/384)
 if(x&&row)edges+=Math.abs(v-y[i-1])+Math.abs(v-y[i-384])
 tiles[Math.floor(x/24)+16*Math.floor(row/24)]+=v/576
 }
 return {width:src.width,height:src.height,sd:Math.sqrt(Math.max(0,squares/y.length-(total/y.length)**2)),edge:edges/(2*y.length),tiles:tiles.map(Math.round)}
}
function judge(m,b){
 if(m.width<1920||m.height<1080||m.width*9!==m.height*16)return 'RESOLUTION'
 if(!(m.sd>=10&&m.edge>=1.15))return 'FLAT_OR_BLANK'
 if(b){
 if(m.edge<b.edge*.79||m.sd<b.sd*.72)return 'LOST_DETAIL'
 if(m.tiles.reduce((n,x,i)=>n+Math.abs(x-b.tiles[i]),0)/144>13)return 'VISUAL_CHANGE'
 }
}
function check(r,count){
 if(!r||r.pass===false||r.fail||r.errors?.length)throw Error('Scene QA failed '+JSON.stringify(r?.errors||r?.issues)?.slice(0,600))
 if(!count)return
 if(r.pass!==true||r.frames!==count||!r.shots?.length)throw Error('Missing full shot audit. Use --draft for legacy previews.')
 let i=0
 for(const s of r.shots){
 if(s.first!==i||!Number.isInteger(s.end)||s.end<=i||!s.name||!s.reason?.trim())throw Error('Invalid shot '+s.name)
 i=s.end
 }
 if(i!==count)throw Error('Uncovered frames')
}
module.exports={measure,judge,check}
