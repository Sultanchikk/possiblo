#!/usr/bin/env bash
# c2: s28 again (his hand rests on top of her fingers). Waits for the other queues.
cd "$(dirname "$0")/.."; while pgrep -f "c2_qfix.sh|c2_qshark.sh|c2_qlast.sh" >/dev/null; do sleep 20; done
bash post/c2_dofshot.sh s28 72 6 2
echo QLAST2_DONE
