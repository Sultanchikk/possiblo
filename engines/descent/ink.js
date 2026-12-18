export const tau=2*Math.PI,lerp=(a,b,p)=>a+(b-a)*p,sat=x=>Math.min(1,Math.max(x,0))
export function ease(t,a,b){let x=sat((t-a)/(b-a));return x*x*(3-2*x)}
export function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
export let c
export const pen='#151223',shadow='#aaa6c0',paper='#f6f1ec',gold='#e8b745',skin='#ebbf9d'
export function use(ctx){c=ctx;c.lineCap='round';c.lineJoin='round'}
export function at(x,y,z=1,angle=0,sy=z){c.save();c.translate(x,y);c.rotate(angle);c.scale(z,sy)}
export function end(){c.restore()}
export function path(d,f,l=pen,w=2.4){
 let p=typeof d==='string'?new Path2D(d):d
 if(f){c.fillStyle=f;c.fill(p)}
 if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}
}
export function line(d,l=pen,w=2){path(d,null,l,w)}
export function fill(d,f){path(d,f,null)}
export function oval(x,y,w,h,f,l=pen,s=2){let p=new Path2D();p.ellipse(x,y,w,h,0,0,tau);path(p,f,l,s)}
export function grad(x,y,u,v,...colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
export function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');oval(x,y,r,r,g,null)}
export function halo(x,y,r){
 at(x,y,r/94);c.globalCompositeOperation='lighter'
 glow(0,0,140,'#ffc34d3b')
 for(let [w,col] of [[38,'#ffac3812'],[21,'#ffb62920'],[11,'#ffb92c43'],[6,'#ffd6418f'],[3,'#fff8a9']])oval(0,0,94,94,null,col,w)
 end()
}
export function leon(talk=0,turn=0){
 path('M-38 46 L-42 91 L40 92 L31 38','#b17e69')
 path('M-48 -12 Q-54 -72 -11 -76 Q42 -84 45 -20 L44 27 L39 55 Q26 76 -6 72 Q-32 71 -41 42 L-47 26Z',grad(-44,0,44,0,'#f7cc99','#f6ccab','#e4af8b','#a97971'),pen,3)
 fill('M18 -53 Q37 -18 29 -6 L40 18 L25 33 L33 48 L10 67 L-12 70 Q22 75 39 54 L44 1 L38 -45','#986c6c88')
 path('M-45 7 Q-58 -2 -53 17 Q-47 37 -39 30',skin)
 line('M-50 11 Q-44 9 -45 22','#986753',2)
 path('M-46 8 Q-55 -14 -52 -41 Q-47 -75 -17 -79 Q28 -90 42 -55 Q52 -38 45 2 L34 -32 L29 -26 L21 -48 L17 -36 L6 -34 L9 -61 L-5 -30 L-8 -48 L-22 -25 L-21 -40 L-37 -22Z',grad(-46,-50,47,-50,'#d3a769','#fff1c2','#e0c79f','#877267'),pen,2.7)
 fill('M27 -70 Q45 -59 44 -12 L34 -36 L28 -30 L26 -52 L18 -67','#63556866')
 line('M-41 -25 Q-49 -48 -32 -63 L-34 -39 M-24 -48 Q-25 -67 -8 -74 L-13 -62 M-15 -34 L2 -69 M15 -68 L20 -49 M34 -54 L39 -39','#7d634f',1.55)
 line('M-45 -46 Q-35 -75 -8 -76','#fffacd',3.3)
 at(turn*7,1)
 for(let d of [-1,1]){
 at(19*d,-3,d,0,1)
 fill('M-14 -8 L-9 -15 Q7 -23 16 -11 L10 -12 L-10 -6','#76513f')
 fill('M-13 0 Q-1 -13 13 -2 L9 4 L-6 6','#a97962')
 path('M-11 1 Q0 -8 11 0 Q2 5 -11 1','#fff3d8','#3f2934',1.6)
 oval(-2,0,4.6,4.4,'#554348','#422837',1);oval(-2,0,2.6,3,pen,null);oval(-3,-1,1.2,1.2,'white',null)
 line('M-12 -1 Q-1 -9 12 -2 M6 7 L-6 8 M12 2 L16 4','#704738',1.2)
 end()}
 fill('M-3 -3 L-12 20 L-5 24 L7 21 L3 18','#ad7358')
 line('M-5 -6 L-7 13 L-12 20 Q-4 25 7 21 M10 21 L13 23','#714735',1.7)
 line('M-17 19 Q-27 27 -25 42 M16 20 L25 31 M-35 17 L-29 23 M-10 51 Q0 54 6 51 M-5 58 L-5 62','#94634e',1.5)
 if(talk<.16){line('M-19 38 Q3 40 22 32','#452530',2.7);line('M-17 41 Q1 44 15 38','#f9d6ab',1.6)}
 else{at(0,36,1,0,talk);path('M-21 2 Q-3 0 22 -4 Q15 17 -5 16 Q-18 16 -21 2','#56282d');fill('M-18 3 L19 -2 L16 3 Q8 6 -16 7','#fff6db');end()}
 end()
}
