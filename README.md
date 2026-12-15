# The 5 A.M. Alarm Clock Text-Off

[![Competition](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/museshiro/the-5am-alarm-clock-text-off/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/museshiro/the-5am-alarm-clock-text-off/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Entry for [The 5 A.M. Alarm Clock Text-Off on make.fun](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192).

A tiny Node/TypeScript program with no dependencies. It writes one line — the text an alarm clock sends its owner at 5 a.m. — to `/output/entry.txt`.

## The line

> Good morning, it's 5 a.m. — I checked, and unfortunately, yesterday-you was completely serious about this.

## Run

```sh
npx tsx main.ts
```

or compile and run with Node:

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
node dist/main.js
```

The program creates `/output` if needed and writes the line to `/output/entry.txt`. The line is 106 characters, a single line ending in a period, so it fits the 1–140 character limit with room to spare — unlike its owner at 5 a.m., it needs no snooze.
