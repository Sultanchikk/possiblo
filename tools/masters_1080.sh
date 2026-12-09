#!/usr/bin/env bash
# lead: 1080p masters with sound for every part of the film, into film/renders/parts/ (not committed).
#   hook, c6, c8: their own 1080p files. c2, c3, c7: deliver/cN/shots in numeric order + audio of cN_preview.mp4.
#   c4: post/c4_preview.py at --w 1920 (it adds the depth HUD), written to a copy so the chunk's preview is not overwritten.
#   c5: tools/c5_master_1080.py (flashback grade + chalk from post/c5_post.py over the shots).
set -e; cd "$(dirname "$0")/.."; O=film/renders/parts; mkdir -p $O engine3/out
cp film/renders/hook_full.mp4 $O/1_hook.mp4; cp deliver/c6/c6_full_1080p.mp4 $O/6_c6.mp4; cp deliver/c8/c8_1080.mp4 $O/8_c8.mp4
for c in 2 3 7; do
  ls deliver/c$c/shots/*.mp4 | sort -V | sed "s#^#file '$PWD/#;s#\$#'#" > $O/c$c.txt
  ffmpeg -v error -y -f concat -safe 0 -i $O/c$c.txt -i deliver/c$c/c${c}_preview.mp4 -map 0:v -map 1:a -c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -shortest $O/${c}_c$c.mp4
done
ffmpeg -v error -y -i deliver/c4/c4_preview.mp4 -vn -ac 2 -ar 44100 engine3/out/c4_full.wav
sed -e "s#^dst = .*#dst = '$PWD/$O/4_c4.mp4'#" -e "s#'-crf', '24'#'-crf', '18'#" engine3/post/c4_preview.py > engine3/post/_c4_master_tmp.py
(cd engine3 && python3 post/_c4_master_tmp.py --w 1920); rm engine3/post/_c4_master_tmp.py
(cd engine3 && python3 ../tools/c5_master_1080.py ../$O/5_c5.mp4)
ls -la $O/*.mp4
