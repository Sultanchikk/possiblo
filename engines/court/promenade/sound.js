// Deterministic mono ambience, no external samples.
function parkAudio(rate=24000){
 const out=new Float32Array(rate*16),tau=Math.PI*2
 let seed=32,wind=0,road=0
 const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1)
 for(let i=0;i<out.length;i++){
 let t=i/rate
 wind=.988*wind+.012*noise();road=.87*road+.13*noise()
 let a=.42*wind+.035*road
 for(let k of [1.9,6.7,12.1]){
 let u=t-k
 a+=(road*.125+.019*Math.sin(tau*(99*u-3*u*u)))*Math.exp(-u*u*.6)
 }
 for(let [period,v] of [[.69,.45],[.71,.27]]){
 let f=t%period
 if(f<.2)a+=v*(.42*Math.sin(tau*(105*f-160*f*f))+road)*Math.exp(-32*f)
 if(f>.06&&f<.18)a+=v*.2*noise()*Math.sin(Math.PI*(f-.06)/.12)**2*Math.exp(-11*(f-.06))
 }
 for(let k of [1,1.23,4.9,9.3,9.57,13.9]){
 let u=t-k
 if(u>=0&&u<.16)a+=.035*Math.sin(tau*((2400+200*Math.sin(k))*u-2900*u*u))*Math.sin(Math.PI*u/.16)**3
 }
 out[i]=a*Math.min(1,50*t,(16-t)*3)
 }
 return out
}
if(typeof module!=='undefined'&&require.main===module)process.stdout.write(Buffer.from(parkAudio().buffer))
