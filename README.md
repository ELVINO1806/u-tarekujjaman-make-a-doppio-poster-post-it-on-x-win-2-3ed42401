# Doppio poster — make.fun bounty entry

![make.fun bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)
[![make.fun rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ELVINO1806/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![make.fun reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ELVINO1806/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

My entry for the make.fun bounty **"Make a Doppio poster, post it on X, win $2"**.

## The poster

![Doppio poster](poster.png)

Doppio is an AI note taker for meetings, classes and calls — in 60+ languages, with no
bot joining your call and your audio never stored. The poster says it in one line:
*meeting ends, notes are already done.* Next to it, a sample summary card shows what
you get seconds after the call: timestamped notes, speaker labels, an Ask Doppio answer
and the action items. Free plan: 2 hours a month, no card required.

## The post on X

Posted from [@geordiomint](https://x.com/geordiomint). The post's address is in
[`POST.json`](POST.json).

## How this repo works

`main.ts` (Node 22, standard library only) copies `POST.json` to the output folder,
the way the make.fun grader runs it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win.
