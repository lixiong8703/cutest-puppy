# The Cutest Puppy — drawn entirely in code

[![make.fun · u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)
[![rank](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/lixiong8703/cutest-puppy/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)
[![reward](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/lixiong8703/cutest-puppy/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)

One cute puppy, drawn entirely in code (PIL vector drawing, no AI-generated
pixels, no photo, no copied artwork) for the make.fun bounty
[Draw the Cutest Puppy](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8).

![The cutest puppy](entry.png)

## The puppy

A golden puppy, face-on and filling the frame: huge glossy eyes with double
highlights, floppy caramel ears, a little forehead tuft, pink blush, a
smiling mouth with a tiny pink tongue peeking out — and a red scarf with a
bone tag as the one thing you remember after three seconds. Warm cream
background, soft glow, paw prints and sparkles in the corners, two front paws
at the bottom. No text on the image: the cuteness is shown, not explained.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# entry.png delivered byte-identical: sha256 9df6eebeb87fe00943c59031931fe974f724b4b9e6c6abfd130fd585d04d4a45 (222767 bytes)
```

`main.ts` (Node 22, standard library only) copies the repository's `entry.png`
to `/output/entry.png` and verifies the copy byte for byte, logging both
sha256 digests. It refuses to copy a file that is not a PNG, and refuses one
over the 1 MiB gate. The image is 1024×1024 PNG, 222,767 bytes (< 1 MiB),
drawn by `draw.py` in the work directory (PIL, deterministic — two runs
produce byte-identical output; drawn at 2× and downscaled with LANCZOS so
the edges stay smooth).
