#!/usr/bin/env python3
# c03 preview mix: voice (shot table `audio`) + a light SFX/ambience pass at the scene's cue times; loudness -14 LUFS.
import json, re, subprocess, sys, numpy as np, yaml
R='/home/user/possiblo'; SR=44100
sync=open(f'{R}/proto/web3d/scenes/data/sync_tartarus_c03.js').read(); S=json.loads(sync[sync.index('{'):sync.rindex('}')+1])
DUR=S['duration']; N=int((DUR+1)*SR); mix=np.zeros(N,np.float32)
def pcm(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True); return np.frombuffer(r.stdout,np.float32).copy()
def put(x,at,g=1.0,maxd=None,fade=.01):
    if maxd: x=x[:int(maxd*SR)].copy()
    n=min(len(x)//2,int(fade*SR));
    if n>0: x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n)
    i=int(at*SR); j=min(N,i+len(x)); mix[i:j]+=x[:j-i]*g
shots=yaml.safe_load(open(f'{R}/film/tartarus/shots/c03.yml'))
for sh in shots:
    for au in sh.get('audio') or []:
        x=pcm(f"{R}/film/tartarus/lines/{au['file']}"); seg=x[int(au['start']*SR):int(au['end']*SR)].copy(); put(seg,sh['t0']+au['at'],1.0,fade=.008)
def wordAt(txt,frm):
    for w in S['words']:
        if w['start']>=frm-.01 and re.sub('[^a-z0-9]','',w['word'].lower())==txt: return w['start']
    return frm
L=f'{R}/sfx_library/'
F={k:pcm(L+v) for k,v in dict(chain='metal/fs492473_Metal_Chain.wav.ogg',chainH='metal/fs611673_heavy_chain_211112-152243.WAV.ogg',hit='impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg',
  thud='impact/Dull_thud.ogg',slap='impact/fs395357_Hand_1.ogg',click='ui/fs634325_Click_mouse_movements.ogg',whoosh='whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg',
  whoosh2='whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg',fly='whoosh/fs623151_airplane_flyby_09.wav.ogg',glass='glass/fs123008_glassbowl.wav.ogg',zap='electric/fs87976_electric.wav.ogg',
  buzz='electric/fs222679_AC-buzz_02.ogg',servo='mech/fs160718_Servo_2_Panera.wav.ogg',hiss='mech/fs479295_R19-37-Steam_Hiss.wav.ogg',gate='metal/fs399449_cemeterygate16.aif.ogg',
  pipe='metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg',press='hydraulic/fs468094_Hydraulic_press.wav.ogg',drone='drone/fs683806_SFX_Electric_ACtuator_Under_Load_1.mp3.ogg',
  engine='engine/fs438073_G14-04-Clattering_Engine.wav.ogg',shutter='ui/fs249750_Camera_shutter_in_Sony_A55.ogg').items()}
def loop(x,a,b,g):
    n=int((b-a)*SR); y=np.tile(x,n//len(x)+1)[:n].copy(); put(y,a,g,fade=.3)
# ambience beds
loop(F['buzz'],0,40.6,.05); loop(F['engine'],47.6,83.1,.035); loop(F['hiss'],86.0,88.5,.05)
# s001
put(F['drone'],0,.10,2.9,.2); put(F['chain'],.42,.5,.8)
CH=[wordAt('crimes',2.98)+.25,wordAt('cant',2.98)+.1,wordAt('pronounce',2.98)+.15]
for c in CH: put(F['chain'],c,.45,.6)
put(F['hit'],CH[2],.6,1.0)
for k in range(18): put(F['click'],6.6+k*.11,.25,.12)
put(F['whoosh2'],8.7,.3,.5)
for i in range(14): put(F['click'],8.96+i*.09+.04,.22,.1)
put(F['chainH'],9.78,.4,1.0); put(F['whoosh'],10.9,.25,.4)
put(F['zap'],wordAt('exist',11.12),.12,.6); put(F['zap'],wordAt('email',11.12),.12,.6)
put(F['chainH'],21.85,.45,1.0); HB=25.64+2.05; put(F['thud'],HB,.8,.8); put(F['glass'],HB,.35,1.2)
put(F['slap'],25.64+1.38,.25,.3)   # light switch
put(F['thud'],33.9,.6,.6); put(F['zap'],40.3,.25,.7)
put(F['click'],wordAt('earth',40.6)+.1,.5,.15)
put(F['zap'],44.05,.12,.4); put(F['fly'],44.4,.35,3.2,.3)
put(F['pipe'],49.03,.6,.8); put(F['pipe'],49.25,.4,.6); put(F['chain'],49.45,.4,.6); put(F['whoosh2'],50.6,.3,.4); put(F['thud'],50.9,.3,.4)
put(F['press'],54.0,.08,3.5,.4)
put(F['servo'],66.0,.25,1.0); put(F['click'],67.14,.6,.12); put(F['servo'],67.4,.35,2.0); put(F['shutter'],69.0,.2,.4)
put(F['slap'],71.28,.6,.4); put(F['click'],70.4,.2,.1)
put(F['hiss'],78.6,.25,2.4,.2); PUN=wordAt('forever',78.42)+.25; put(F['thud'],PUN,.7,.6)
put(F['press'],83.12,.25,1.0); put(F['gate'],83.74,.55,1.2); put(F['zap'],83.74,.2,.5); put(F['whoosh'],85.4,.2,.6)
put(F['thud'],86.31,.7,.7); put(F['pipe'],86.31,.35,.6); put(F['chainH'],86.85,.6,.8)
out=sys.argv[1]
mix=np.clip(mix[:int(DUR*SR)],-1,1)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2',out],input=mix.tobytes(),check=True)
print('wrote',out)
