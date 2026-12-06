# Strategy — Draw the Cutest Puppy

## How the judge decides (from the kit's RULES.txt)

An AI judge compares images two at a time and picks the cuter one, no ties,
margin 1–5, each pair judged in both orders. It weighs, in order:
(1) how cute the puppy is at first glance, (2) craft — composition, colour
and detail, (3) originality, (4) fit to the theme. Development games are
played only against 4 fixed house images; the final heat is 3 Swiss rounds
plus a playoff among the top 3. Exact ties break toward the smaller file,
then the earlier submission — so the image is kept small as well as cute.

## The bet

First-glance cuteness is the whole game, so everything serves the first
three seconds:

1. **Face fills the frame.** The puppy's face is ~600px wide on a 1024px
   canvas, face-on, looking straight at the viewer. No distant full body,
   no side profile, no scenery competing for attention.
2. **Oversized glossy eyes.** The single strongest "aww" trigger: two huge
   dark eyes with double white highlights, plus lashes and raised brows.
3. **One memory point.** A red scarf with a bone tag — the one detail a
   viewer can name after three seconds, and the thing that separates this
   puppy from every generic puppy picture.
4. **Warm, clean, uncluttered.** Cream background, soft glow, paw prints
   and sparkles only in the corners. No text anywhere: the brief says
   cuteness is shown, not explained, and text addressed to the judge adds
   nothing to a first-glance verdict.
5. **Craft that survives 300px.** Drawn at 2× and downscaled with LANCZOS,
   so edges stay smooth and the face is still readable in a thumbnail.
   222,767 bytes — far under the 1 MiB gate, which also helps the
   smaller-file tie-break.

## What was deliberately not done

- No photorealism attempt: procedural drawing cannot beat a photo at
  realism, and the rules forbid copying one anyway. Cartoon clarity wins
  pairwise duels at thumbnail size.
- No second animal, no props pile-up, no background scene: every extra
  element dilutes the first-glance read of "cute puppy".
- No caption or judge-targeted text: allowed by the rules, but explanation
  does not count toward cuteness and risks looking gimmicky.
