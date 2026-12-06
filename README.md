# Cutest Cat Photo Contest — entry by @bup-bu-bam

[![Cutest Cat Photo Contest](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/johnnguyen-90/cutest-cat-m4/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/johnnguyen-90/cutest-cat-m4/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Our entry for the [Cutest Cat Photo Contest](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39): one cream-and-ginger Scottish-fold kitten peeking over the folded edge of a cream knitted blanket, chin resting between its two front paws, enormous amber eyes looking straight up at the camera in soft warm window light.

## How it runs

- `entry.jpg` — the portrait itself: 1024x1024 JPEG, 194,404 bytes.
- `main.ts` — the entry program. It reads the shipped portrait, verifies it against the contest gate (whole JPEG with SOI/EOI markers intact, exactly 1024x1024 pixels parsed from the frame header, at most 1 MiB), writes it to `/output/entry.png`, then reads the written file back and holds it to the same checks byte for byte before reporting success.

Run it with Node 22.18 or later:

```bash
node main.ts
```

## License

MIT — see `LICENSE`.
