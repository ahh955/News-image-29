# The World in One Day — 29 November 2026

[![Competition](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/ahh955/News-image-29/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/ahh955/News-image-29/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-page newspaper front page summing up Sunday, 29 November 2026 in
35 stories across 7 regions — drawn flat, no photos, every story labelled
for how it is known (CONFIRMED / OFFICIAL / REPORTED / CLAIM / ONGOING).

Built for the make.fun bounty
[news-image-20261129](https://make.fun/bounty/news-image-20261129):
"Sum up 29 November's world news in one image".

## How it is made

`build_image.py` draws `entry.png` (1024×1024, deterministic) with PIL:
a big serif date headline, a red DATE CHECK bar, three illustrated lead
panels, eight small illustrated panels, an IN NUMBERS strip of confirmed
figures only, a world map with numbered dots, and a numbered ALSO ON list
of 24 more stories.

`main.ts` is the entrypoint: it copies `entry.png` to `/output/entry.png`
after checking the PNG signature, the 1024×1024 size and the 1 MiB limit.
