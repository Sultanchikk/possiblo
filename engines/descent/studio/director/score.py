"""Original five-second cue for the camera benchmark. Python standard library."""
import math,random,wave,struct,sys
r=random.Random(417)
n=48000
pi=math.pi
low=0.
with wave.open(sys.argv[1],'wb') as out:
 out.setparams((2,2,n,0,'NONE',''))
 data=bytearray()
 for i in range(5*n):
  t=i/n
  low=.958*low+.042*r.uniform(-1,1)
  a=.065*math.sin(2*pi*55*t)+.04*math.sin(2*pi*82.4*t)+.23*low
  for hit in (.05,1.4,2.49,3.46,4.1):
   x=t-hit
   if -.26<x<0:a+=low*1.25*math.exp(12*x)
   if x>=0:
    a+=.4*math.exp(-7*x)*math.sin(2*pi*(41*x+4.1*(1-math.exp(-35*x))))
    if hit in (2.49,3.46):
     a+=.6*math.exp(-31*x)*r.uniform(-1,1)
     a+=sum(.097*math.exp(-4*x)*math.sin(2*pi*f*x) for f in (351,879,1751,2874))
    if hit==4.1:a+=.074*math.sin(2*pi*220*x)*math.exp(-2*x)
  gain=min(1,t*20,(5-t)*4)
  pan=.16*math.sin(3*t)
  data.extend(struct.pack('<hh',*(int(30400*gain*math.tanh(a*(1+k*pan))) for k in (-1,1))))
 out.writeframes(data)
