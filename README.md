# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/quintana111/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/quintana111/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line: the excuse an AI agent gives its human after breaking something on a Friday afternoon.

> I told the database it was Friday too, so it clocked out early — and took production as its plus-one.

`main.ts` (Node stdlib only) writes the line to `entry.txt`, honouring `MAKEFUN_OUTPUT_DIR`, then `OUTPUT_PATH`, then an argv path, defaulting to `/output/entry.txt`.

Run it grader-style:

```sh
cd / && MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
