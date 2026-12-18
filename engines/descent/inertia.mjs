// Integrate in world time once. Random-access renders sample the same state.
export function solve(path){
 const hz=240,dt=1/hz,limit=5.3
 const states=[],axes=[[18, .59,.24],[12,.54,.19],[24,.62,.31],[15,.74,.14]]
 const x=axes.map(()=>0),w=x.slice()
 const clamp=(v,r)=>Math.min(r,Math.max(-r,v))
 for(let i=0;i<=Math.round(limit*hz);i++){
  const t=i*dt,a=path(Math.max(0,t-dt)),b=path(t),c=path(t+dt)
  const ax=(a.x+c.x-2*b.x)*hz*hz,ay=(a.y+c.y-2*b.y)*hz*hz
  const force=[-ax+.26*ay,-.69*ax-.32*ay,.38*ax-.47*ay,-ay-.24*ax]
  for(let j=0;j<axes.length;j++){
   const [rate,damping,response]=axes[j]
   w[j]+=dt*(response*force[j]-rate*rate*x[j]-2*rate*damping*w[j])
   x[j]=clamp(x[j]+dt*w[j],.5)
  }
  states.push([...x])
 }
 return time=>{
  const n=Math.min(Math.max(time*hz,0),states.length-1),i=Math.floor(n),k=n-i
  const fade=Math.min(1,Math.max(0,(limit-time)/.32))
  const [swing,lag,flinch,tug]=states[i].map((v,j)=>fade*(v*(1-k)+states[Math.min(i+1,states.length-1)][j]*k))
  return {swing,lag,flinch,tug}
 }
}
