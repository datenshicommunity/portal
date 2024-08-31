---
date: 2021-06-04 01:00:00
title: Performance Points
description: This is our formulas for the pp calculations
image: https://imgassets.datenshi.pw/kurosawa/850180235093606450/datenshi_pp.png
category: osu
author: troke12
tag: osu, pp
---

## Explanation

We are having of much questions about the calculation works, because datenshi it's providing the custom calculation that
make we more different, this calculation are still 10:11 with official bancho but there are some modifications that we
make, please see below

## PP Rate per Drain Time

Our system scales PP gain based on map's drain length. It decreases PP gain for super short maps (low capped at 30
seconds). On the other side, any long maps gain a permanent buff as well.

### PP Penalty Graphs

<iframe src="https://www.desmos.com/calculator/qhnxmnor3p?embed" width="500" height="500"></iframe>

### PP Penalty Formulas

$ PPTimeRate = \begin{dcases}
10 & \ t \lt 30 \\
5(y^2-y), y = \frac{x-20}{10} & \ 30 \leq t \leq 60 \\
100 & \ t \gt 60 \\
\end{dcases} $

### PP Penalty Mapping Table

| $ x\_{1} $ | $ a(x\_{1}) $ | $ 100 - a(x\_{1}) $ |
| ---------- | ------------- | ------------------- |
| 30         | 10            | 90                  |
| 35         | 18.75         | 81.25               |
| 40         | 30            | 70                  |
| 45         | 43.75         | 56.25               |
| 50         | 60            | 40                  |
| 55         | 78.75         | 21.25               |
| 60         | 100           | 0                   |

### PP Buff Graph

<iframe src="https://www.desmos.com/calculator/pnzwphb8y7?embed" width="500" height="500"></iframe>

### PP Buff Mapping Table

| $ x\_{1} $ | $ a(x\_{1}) $ |
| ---------- | ------------- |
| 180        | 100           |
| 240        | 100           |
| 300        | 100           |
| 450        | 105           |
| 600        | 110           |
| 900        | 113           |
| 1200       | 116           |
| 1500       | 119           |
| 1800       | 122           |
| 2400       | 124           |
| 3000       | 126           |
| 3600       | 128           |
| 5400       | 134           |
| 7200       | 140           |

## Taiko PP

Our system use an extra approach to calculate PP on Taiko. We check how hard to comprehend the pattern either with very
low or very high scroll speed, this also affected by mod usage as well.

## Mania PP

We gave extra buff on mania in NC and DT

Tested on map ([Harumaki Gohan - Yakusoku 7.30\*](https://osu.ppy.sh/beatmapsets/1258543#mania/2616136))

Both using NC and DT on total score 758.078

![ss](https://imgassets.datenshi.pw/kurosawa/820960365138411571/unknown.png)
