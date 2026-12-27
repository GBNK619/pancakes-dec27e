# Lumps Mean Lift

## Gate

One line, maximum 200 characters, exactly one sentence: a complete, cookable
fluffy-pancake recipe. `main.ts` enforces the gate before writing — it throws
if the line is empty, over 200 characters, contains a newline, or is not a
single sentence ending in terminal punctuation.

## Criteria covered

- **Flour-to-liquid ratio:** 1 cup flour to 3/4 cup buttermilk (plus 1 egg) —
  thick enough to stay fluffy, wet enough to pour.
- **Leavening + acid:** 1/2 tsp baking soda activated by the acidic buttermilk.
- **Seasoning:** a pinch of salt.
- **Rest time:** 10 minutes, so the flour hydrates and the soda starts working.
- **Pan heat:** medium-hot, in butter.
- **Bubble flip cue:** flip when bubbles pop and stay open (not when they first
  appear), then 1 minute more.
- **Memorable trick:** "lumps=lift" — stop mixing while the batter is still
  lumpy; overmixing develops gluten and kills the fluff.

## Final line (195 characters)

> Mix 1 cup flour, 1/2 tsp baking soda, pinch salt, 3/4 cup buttermilk, 1 egg till lumpy—lumps=lift—rest 10 min, fry medium-hot in butter, flip when bubbles pop and stay open, 1 min more, eat warm.

Exact character count: **195 / 200**.

## Why this line

Every clause earns its characters: quantities first so it can be cooked from
memory, the acid–soda pair for lift, the rest and the "bubbles stay open" cue
for timing without a clock-watching guess, and "lumps=lift" as the one
counterintuitive rule a reader remembers next Saturday. Five characters of
headroom keep it safely under the limit under any counter.

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Writes the line plus a trailing newline to
`${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt` and logs the line with its
character count. Deterministic: no randomness, no network, no dependencies
beyond Node's standard library.

Validated locally before submission.
