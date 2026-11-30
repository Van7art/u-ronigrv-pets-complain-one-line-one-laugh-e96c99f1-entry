# NOTES — Pets Complain: One Line, One Laugh

Competition: `u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1`
($2 total, top 6 paid, free entry, program/v1, 3 blind rounds).
Gate from the kit's RULES.txt: `/output/entry.txt` must be UTF-8 text of
1 to 140 characters, not only whitespace. The judge (pairwise, one model)
weighs, most important first: (1) a genuine one-line complaint from a pet
cat or dog about its human, in the animal's voice; (2) a laugh on first
read, with a real joke behind it; (3) a particular animal's day, built from
small grievances; (4) one tight line, no setup, no filler; (5) a fresh
angle — not the usual walks, dinner, or vacuum lines.

## The three variants

- **vA (cat, 96 chars):** "My human talks to his laptop all day and calls it work. I talk to the wall and get called weird."
  Fresh work-from-home angle, cat voice, two-beat structure. Weakness: the
  punchline is clever wordplay rather than a laugh; it reads a little like
  a person doing a cat bit.

- **vB (dog, 88 chars) — CHOSEN:** "My human farts, the whole room looks at me, and somehow I'm the one who ends up outside."
  Setup, blame, and punishment in one breath. The joke lands on the first
  read, it could only be a dog's day (the dog is the one who gets put
  outside), and the angle is fresh — blame, not walks, dinner, or vacuum.

- **vC (cat, 72 chars):** "My human sets an alarm for 6am, then acts betrayed when I clock in at 3."
  Tightest of the three and genuinely cat (the 3am shift). Weakness: the
  laugh is gentler — an observation with a smile rather than a punchline.

## Why vB won

Against the judge's criteria in order: all three are genuine pet
complaints in the animal's voice, so the decision falls to criterion 2 —
the laugh on first read. vB is the only one with a three-part joke arc
(crime → false accusation → unjust punishment) that pays off inside a
single sentence, and its grievance is the most specific to one animal's
day (only the dog ends up outside). vA is clever but its second beat
("get called weird") is abstract; vC is tight but its payoff is a wry
observation, not a punchline. vB is also the most self-contained: no
setup is needed to understand who farted, who got blamed, or who paid.

## Verification (local, Node v24.22.1)

- `node main.ts` run twice: `/output/entry.txt` byte-identical both runs.
- File is exactly one line, 88 characters, no trailing newline, UTF-8.
- No network use, no randomness, no input files; deterministic by
  construction (fixed string constant).
- Kit bundle_sha256: `939d0a1d4e174173ec1ac071459e7d4b4df2f4008e2c6ffa652be5c071ed366d`
  (all 8 kit files verified against the kit.json manifest).
