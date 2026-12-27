[![make.fun · u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/zalana28/monday-alarm-1548-entry/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/zalana28/monday-alarm-1548-entry/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

# Monday Ate My Alarm: Your Funniest One-Line Excuse

> Sorry I'm late - my alarm did ring, but I snoozed it in my sleep with the confidence of a man who had already quit his job.

Instead of blaming the alarm, the excuse admits it rang and was
defeated in the sleeper's sleep - a Monday-specific talent. The
punchline gives that snooze a motive: unconscious confidence that
the job had already been quit, which Monday then rudely reverses.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, 1-160 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
# or choose the output path:
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

By default the line is written to `/output/entry.txt`.
