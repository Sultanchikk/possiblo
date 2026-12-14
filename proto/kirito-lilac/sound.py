"""Procedural stereo rain, sleeve, wet footsteps and gusts."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
rng=np.random.default_rng(109)
sr=48000
t=np.arange(sr*6)/sr
def band(n,lo,hi):
    x=sosfilt(butter(2,[lo,hi],fs=sr,btype='bandpass',output='sos'),rng.normal(size=n))
    return x/x.std()
def gust(c,w):
    return np.exp(-((t-c)/w)**2)
air=band(len(t),80,360)*(.006+.016*gust(1,.65)+.03*gust(2.9,.76)+.02*gust(4.32,.26))
mix=np.array([air+.012*band(len(t),680,6600)+.009*band(len(t),220,1450) for _ in range(2)])
def add(start,x,pan=0):
    i=int(start*sr)
    mix[:,i:i+len(x)] += np.array([[1-pan],[1+pan]])*x[:len(t)-i]
for _ in range(444):
    a=np.arange(2200)/sr
    x=(np.sin(6.283*rng.uniform(680,3600)*a*(1+5*a))+.6*band(len(a),2300,6500))*np.exp(-155*a)
    add(rng.uniform(0,6),x*rng.uniform(.001,.03),rng.uniform(-.85,.85))
for start in (1.2,4.4):
    a=np.arange(sr)/sr
    kick=np.sin(2*np.pi*(48*a+2.25*(1-np.exp(-36*a))))*np.exp(-7*a)
    add(start,.44*kick+.23*band(len(a),55,340)*np.exp(-12*a))
    add(start-.29,.115*np.hanning(30300)*band(30300,230,1850))
for at,dur,gain in [(.76,.41,.044),(1.2,.5,.062),(2.3,1.12,.046),(3.48,.52,.045),(4.23,.58,.069),(4.94,.52,.022)]:
    a=np.arange(int(sr*dur))/sr
    add(at,gain*np.sin(np.pi*a/dur)**2*band(len(a),430,2900))
for n in range(17):
    a=np.arange(14400)/sr
    k=1.42 if n==16 else rng.uniform(.74,1.0)
    thump=np.sin(6.283*(126*a+1.27*(1-np.exp(-68*a))))*np.exp(-34*a)
    splash=band(len(a),1100,7600)*np.exp(-19*a)*(.56+.44*np.cos(111*a))
    tap=band(len(a),150,910)*np.exp(-43*a)
    add(1.2+n*.2,k*(thump*.29+splash*.102+tap*.13)*(1-np.exp(-1100*a)),(-1)**n*.13)
    add(1.2+n*.2+.058,.026*band(len(a),2050,8600)*np.exp(-21*a))
add(4.25,.064*band(20000,430,5500)*np.hanning(20000))
a=np.arange(sr)/sr
add(0,(.074*band(sr,60,280)+.047*band(sr,900,5100)+.035*np.sin(6.283*(120*a-22*a*a)))*np.exp(-3.3*a),.52)
mix*=np.minimum(1,np.minimum(t/.15,(6-t)/.35))
write('corridor.wav',sr,(np.tanh(mix.T*1.6)*30000).astype(np.int16))
