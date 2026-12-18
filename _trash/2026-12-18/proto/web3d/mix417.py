"""Mix the supplied reference track with deterministic contact and motion accents."""
import array, math, random, subprocess, sys, tempfile, wave
from pathlib import Path

rate=48000
length=rate*15
audio=[0.0]*length
random.seed(417)

def add(at, seconds, amp, source):
    start=round(at*rate)
    for i in range(int(seconds*rate)):
        if 0<=start+i<length:
            audio[start+i]+=amp*source(i/rate,i/(seconds*rate))

def sweep(at, duration, volume):
    low=high=0
    def sw(t,u):
        nonlocal low,high
        n=random.uniform(-1,1)
        low+=.042*(n-low)
        high+=(.14+.2*u)*(n-high)
        return (high-low)*math.sin(math.pi*u)**2
    add(at-duration*.74,duration,volume,sw)

for t,power in [(1.4,.77),(2.7,.86),(8.47,1),(9.12,.9),(11.94,.69),(12.86,.91),(13.60,.6)]:
    sweep(t-.04,.245,power*.35)
    def contact(s,u):
        thump=math.sin(math.tau*(43*s+2.25*(1-math.exp(-48*s))))
        return min(1,s*1700)*(.56*thump*math.exp(-11*s)+random.uniform(-.45,.45)*math.exp(-37*s))
    add(t,.58,power,contact)
    for _ in range(14):
        f=random.uniform(1150,7850)
        add(t+random.uniform(.044,.38),.1,.036,lambda s,u: math.sin(math.tau*f*s)*math.exp(-9*u))
for t in [.228,.456,.684,.912,10.66,11.08,11.5,14.07,14.49]:
    add(t,.095,.14,lambda s,u:(math.sin(585*s)+.45*random.uniform(-1,1))*math.exp(-7*u))
for t in [1.05,5.67,7.32,8.85,9.49,11.7,12.46,13.25]:
    sweep(t,.27,.19)

if __name__=='__main__':
    if len(sys.argv)!=4: sys.exit('python3 mix417.py silent.mp4 reference.mp4 result.mp4')
    with tempfile.TemporaryDirectory() as tmp:
        effects=Path(tmp)/'hits.wav'
        samples=array.array('h',(int(32767*max(-1,min(1,x))) for x in audio))
        with wave.open(str(effects),'wb') as wav:
            wav.setparams((1,2,rate,0,'NONE','NONE'))
            wav.writeframes(samples.tobytes())
        mix=('[1:a]aresample=48000,atempo=1.05958,apad,atrim=duration=15,volume=0.70[bed];'
             '[2:a]pan=stereo|c0=c0|c1=c0[fx];[bed][fx]amix=inputs=2:normalize=0,'
             'alimiter=limit=0.94:latency=1,afade=t=in:d=0.025,afade=t=out:st=14.78:d=0.22[mix]')
        subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-i',sys.argv[2],'-i',str(effects),
            '-filter_complex',mix,'-map','0:v','-map','[mix]','-t','15','-c:v','copy','-c:a','aac',
            '-b:a','224k','-movflags','+faststart',sys.argv[3]],check=True)
