import subprocess as sp, json
from pathlib import Path
path='Descent-Final.mp4'
meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',path]))['streams']
print([(s['codec_name'],s['duration'],s['nb_frames']) for s in meta])
assert len(meta)==2 and int(meta[0]['nb_frames'])==684 and abs(float(meta[0]['duration'])-float(meta[1]['duration']))<.04
assert len(list(Path('output').glob('*.jpg')))==684
assert all((Path('output')/f'{i}.jpg').stat().st_size>12000 for i in range(684))
frames=sp.check_output(['ffmpeg','-v','error','-i',path,'-map','0:v','-vf','scale=160:90','-f','framemd5','-']).decode().splitlines()
print('distinct frames',len(set(f.split(',')[-1] for f in frames if not f.startswith('#'))))
# Decode the final frames, not just their metadata.
import numpy as np
raw=sp.check_output(['ffmpeg','-v','error','-i',path,'-vf','scale=160:90,format=gray','-f','rawvideo','-'])
luma=np.frombuffer(raw,dtype=np.uint8).reshape(-1,90,160)
assert len(luma)==684
assert float(luma.std(axis=(1,2)).min())>5
assert (np.diff(luma.astype(np.int16),axis=0)!=0).any(axis=(1,2)).all()
timings=sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','frame=best_effort_timestamp_time','-of','json',path])
timestamps=[float(f['best_effort_timestamp_time']) for f in json.loads(timings)['frames']]
assert np.allclose(timestamps,np.arange(684)/60,rtol=0,atol=.00001)
print('684 frames checked for contrast, changes and presentation time')
