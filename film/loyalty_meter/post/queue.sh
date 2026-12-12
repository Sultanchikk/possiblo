#!/usr/bin/env bash
# render + mix chunks in order: bash queue.sh 3 4 5 ...  (waits for any running render_par first)
# Motion QA gate (user 2026-12-11): a chunk renders only when its motion QA (-77: OVERREACH, HAND_IN_HEAD, LEG_STRETCH,
# FOOT_SLIDE, STILL = nobody frozen > 1.5 s) prints no problems. QA_SKIP=1 skips the gate (only with the user's OK).
cd /home/user/possiblo/proto/web3d
while pgrep -f "render_par.sh" > /dev/null; do sleep 20; done
for n in "$@"; do c=$(printf %02d $n); mkdir -p out/lm$c
  if [ "${QA_SKIP:-0}" != "1" ]; then
    READY_TIMEOUT=1500000 node render3d.mjs lm$c --stills out/lm$c/qa -77 > out/lm$c/qa.log 2>&1
    if grep -qE "^(\[page\] )?QA( K)?:$" out/lm$c/qa.log || ! grep -q "QA: NO PROBLEMS FOUND" out/lm$c/qa.log; then
      echo "lm$c: QA FAILED, not rendered (see out/lm$c/qa.log)"; grep -E "STILL|OVERREACH|HAND_IN_HEAD|LEG_STRETCH|FOOT_SLIDE" out/lm$c/qa.log | head -20; continue; fi
  fi
  bash render_par.sh lm$c out/lm$c/lm$c.mp4 4 > out/lm$c/render.log 2>&1 && \
  if [ "$n" = "1" ]; then python3 /home/user/possiblo/film/loyalty_meter/post/mix_lm01.py out/lm$c/lm$c.mp4 out/lm$c/lm${c}_mix.mp4 >> out/lm$c/render.log 2>&1; else python3 /home/user/possiblo/film/loyalty_meter/post/mix_chunk.py $n out/lm$c/lm$c.mp4 out/lm$c/lm${c}_mix.mp4 >> out/lm$c/render.log 2>&1; fi
  echo "lm$c: $(tail -1 out/lm$c/render.log)"
done
