#!/usr/bin/env bash
# c2: re-render the shark shots (s14, s15) after the fix queue is done
cd "$(dirname "$0")/.."; while pgrep -f c2_qfix.sh >/dev/null; do sleep 20; done
bash post/c2_shot.sh s14 81 2 && bash post/c2_chalkshot.sh s15 114 2; echo QSHARK_DONE
