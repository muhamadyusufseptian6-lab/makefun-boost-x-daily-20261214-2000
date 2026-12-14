# Boost-X daily, 14 Dec 2026 — four quotes for make.fun

[![make.fun](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261214-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261214-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

This repository hands in my four X posts for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261214-2000)
($100 shared by the top 50). Each post, from @budipetirr, quotes a different
new post by [@makefunai](https://x.com/makefunai), is written in its own words
for the post it answers, carries make.fun plus my play code
`makefun-narwhal-doughnut-seed`, and the @makefunai post it answers gets a
like from the same account before I submit.

## Which make.fun posts count

The pool starts at the floor post
https://x.com/makefunai/status/2130763312912814529
and takes every @makefunai post with an id at or above it — its fresh posts,
its quotes, and the thread posts it adds under its own posts. Plain reposts
and replies to other accounts stay out. Anything @makefunai posts while the
bounty is open joins the pool straight away.

## Timing and scoring

Quotes go up after the opening (15 Dec 2026 03:00 WIB, i.e. 14 Dec 20:00 UTC)
and before the close (16 Dec 2026 03:00 WIB, i.e. 15 Dec 20:00 UTC), and stay
public, likes included, until the results are out. [POSTS.json](POSTS.json)
lists their addresses. The house reads each quote's counts through FxTwitter
and scores 2 per repost, 2 per quote, 1 per like, summed across all four;
views only settle an exact tie.

## The program

`main.ts` runs on Node 22 with built-ins only: it checks that POSTS.json
holds one to four distinct X status addresses, then copies the file
byte-for-byte to the output directory. Nothing it writes is scored — the
posts themselves are the entry.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

New to make.fun? Join with my referral code: `515temp1`
