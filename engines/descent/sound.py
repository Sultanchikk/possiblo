"""Synthesize the entire stereo cue. No sampled audio."""
import wave,numpy as np
fs=48000
t=np.arange(round(fs*684/60))/fs
t=np.where(t<=5.3,t,np.where(t<6.8,5.3+(t-5.3)*75/45,t+1))
rng=np.random.default_rng(417)
result=np.zeros((len(t),2))
def mix(a,p=0):
 result[:,0]+=a*np.sqrt((1-p)/2)
 result[:,1]+=a*np.sqrt((1+p)/2)
def noise(f):
 x=rng.normal(size=len(t))
 y=np.fft.rfft(x)
 y*=np.exp(-(np.fft.rfftfreq(len(t),1/fs)/f)**2)
 x=np.fft.irfft(y,n=len(t))
 return x/np.std(x)
def pulse(start,decay):
 d=t-start
 return np.exp(-np.maximum(d,0)/decay)*(d>=0)*(1-np.exp(-np.maximum(d,0)*1600))
def attack(x,dt):return np.clip((t-x)/dt,0,1)
def whoosh(start,width,volume,pan=1):
 d=t-start
 amp=np.exp(-(d/width)**2)
 mix((noise(180)*.46+noise(1400)*.15+noise(6800)*.04)*amp*volume,np.tanh(d/width)*.8*pan)
 mix(.37*volume*np.sin(2*np.pi*(70*d-16*d*d/width))*amp)
def thump(start,volume):
 d=t-start
 mix(noise(4400)*pulse(start,.018)*volume*.57)
 mix(np.sin(2*np.pi*(48*d+3.2*(1-np.exp(-np.maximum(d,0)*66))))*pulse(start,.19)*volume)
for p in [-.87,.87]:
 mix((noise(210)*.04+noise(3400)*.007)*(.4+.5*attack(4.7,.9)+.4*attack(6,1.7)-1.1*attack(7.78,.1)),p)
 for f in [55,82.4,110,164.8,220.4,246.9]:
  mix(np.sin(t*2*np.pi*(f+p*.25))*(.013+.012*np.cos(t*.7+f))*(1-attack(5,.55)+attack(9.1,1.2)),p)
for x in [(.92,.61,.24,-1),(2.1,.15,.17,1),(3.55,.25,.18,1),(4.7,.35,.2,-1),(5.31,.13,.46,1),(5.75,.55,.27,-1),(6.38,.2,.29,1),(7.32,.36,.39,1),(9.17,.32,.15,1),(10.42,.3,.13,-1),(11.72,.58,.12,1)]:whoosh(*x)
for x in [(2.16,.12),(4.9,.16),(5.32,.33),(7.8,.83),(7.87,.44),(8.26,.18),(10.37,.1)]:thump(*x)
mix(noise(89)*pulse(7.82,.76)*.32)
mix(noise(770)*pulse(7.81,.43)*.24)
for i in range(76):
 start=rng.uniform(7.82,9.42)
 mix(np.sin(t*2*np.pi*rng.uniform(350,3800))*pulse(start,rng.uniform(.012,.105))*rng.uniform(.008,.046),rng.uniform(-1,1))
 mix(noise(2700)*pulse(start,.012)*.035,rng.uniform(-1,1))
for f in [329.6,493.9,659.3,987.8]:
 mix(.025*np.sin(2*np.pi*t*f)*(pulse(3.51,1.34)+pulse(11.43,.67)))
for a in [.9,2.1]:
 whoosh(a-.16,.19,.42,1)
 thump(a,.83)
 mix(noise(176)*pulse(a,.25)*.43)
 mix(noise(5900)*pulse(a,.126)*.27)
 for i in range(24):
  s=a+rng.uniform(.01,.31)
  mix(np.sin(t*2*np.pi*rng.uniform(1200,6900))*pulse(s,.078)*.052,rng.uniform(-.9,.9))
mix((noise(410)*.21+noise(4600)*.068)*attack(2.22,.23)*(1-attack(3.5,.14)))
for tt,amp in [(1.036,.35),(2.236,.46),(2.43,.13),(2.68,.15),(2.82,.25),(3.04,.17),(3.31,.19),(3.45,.38)]:
 thump(tt,amp)
 mix(noise(1030)*pulse(tt,.073)*amp*.39)
for tt in [2.34,3.04]:
 mix(noise(5100)*pulse(tt,.16)*.092,.68)
for tt in [.71,1.88,3.69,4.32]:
 whoosh(tt,.135,.21,.7)
whoosh(3.88,.34,.38,-1)
thump(9.73,.16)
# Palm friction, sleeve snaps, scattered reflections from the opposite tower.
for start,stop in [(2.32,2.78),(3.03,3.34)]:
 gate=attack(start,.036)*(1-attack(stop,.065))
 mix(gate*(noise(2470)*.083+np.sin(2*np.pi*(725*t+3*np.sin(t*24)))*.035),.71)
for start,pan in [(1.02,-.12),(2.24,.18),(3.63,-.57),(4.69,-.34),(7.94,.29),(9.25,.33),(9.67,-.18),(10.33,-.42),(11.06,.15)]:
 mix((noise(730)*.083+noise(2600)*.027)*pulse(start,.085),pan)
for a in [.9,2.1,7.8]:
 d=np.maximum(0,t-a)
 mix(.34*np.sin(2*np.pi*(47*d+2.3*(1-np.exp(-37*d))))*pulse(a,.13))
dry=result.copy()
for delay,gain in [(.059,.115),(.094,.085),(.179,.037)]:
 n=int(fs*delay)
 result[n:]+=dry[:-n,::-1]*gain
envelope=np.clip(t/.07,0,1)*np.clip((t[-1]-t)/.19,0,1)
signal=np.tanh(result*1.7)*envelope[:,None]
with wave.open('wind.wav','wb') as out:
 out.setparams((2,2,fs,len(t),'NONE','NONE'))
 out.writeframes((signal*30000).astype('<i2').tobytes())
