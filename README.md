# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/toirant/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/toirant/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

Entry for the [make.fun bounty](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
**"One Line, No Mercy: Roast Your Wi-Fi"** ($2 pot; 1st $1, 2nd $0.50,
3rd $0.25, 4th $0.15, 5th $0.10). Deadline: Sunday 6 December 2026,
17:20 WAT (16:20 UTC).

## The line

> My Wi-Fi flashes full bars, then buffers a ten-second video like it's
> downloading the ocean through a straw — all signal, no delivery.

134 characters, one line. The angle: the Wi-Fi lies to your face — full
bars on screen — then chokes on a ten-second clip. "All signal, no
delivery" is the sting; the ocean through a straw is the surprise image
that makes it worth repeating out loud.

## How it works

`main.ts` (TypeScript, runs on Node 22 with no dependencies) validates
the line against the gate (1–180 characters, not only whitespace, one
line) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output`). The line is fixed in code, so both grader runs write
byte-identical output: no randomness, no clock, no network, no input
files read. The entrypoint creates the output directory if needed and
never deletes it.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
