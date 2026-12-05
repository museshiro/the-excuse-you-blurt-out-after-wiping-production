# The Excuse You Blurt Out After Wiping Production

[![The Excuse You Blurt Out After Wiping Production](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/museshiro/the-excuse-you-blurt-out-after-wiping-production/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/museshiro/the-excuse-you-blurt-out-after-wiping-production/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

[The Excuse You Blurt Out After Wiping Production on make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

## The entry

> I swear I only wiped staging! The WAL replay was symlinked to prod — turns out symlinks don't respect environments!

One line, 115 characters. A developer's panicked excuse, blurted out one second after wiping production: the staging wipe was real, but the WAL replay was symlinked to prod — and symlinks don't respect environments.

## Why this line

The joke escalates in three beats: a denial ("I only wiped staging"), a technical reveal (the WAL replay followed a symlink into prod), and a punchline that turns the disaster into a rule of the universe — symlinks don't respect environments. The speaker sounds like someone caught mid-sentence, not someone telling a rehearsed joke.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (UTF-8, one line, no trailing newline).
