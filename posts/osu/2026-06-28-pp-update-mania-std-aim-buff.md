---
date: 2026-06-28 03:28:13
title: "PP System Update — Mania Smooth Divisor + STD Aim Buff"
description: "Cliff mania di skor 900K dihapus, aim map std di-buff, stream map relax dikoreksi."
image: https://placehold.co/1200x630/6D28D9/FFFFFF.png?text=PP%20System%20Update%20%E2%80%94%20Mania%20Smooth%20Divisor%20%2B%20STD%20Aim%20Buff
category: osu
author: troke12
tag: osu, pp, mania
---

Update PP hari ini mencakup tiga perubahan:

## [1] Mania — Cliff Divisor Dihapus

Sebelumnya ada "cliff" di skor 900K: skor 895K vs 905K (beda 10K) bisa menghasilkan perbedaan PP sampai +25% secara tiba-tiba. Ini bug, bukan reward untuk improve.

Sekarang transisi smooth dari 800K ke 1M.

**Map 5★, play yang sama:**
- 895K → 145pp (sebelum) vs 160pp (sesudah)
- 905K → 181pp (sebelum) vs 162pp (sesudah)
- Gap yang sebelumnya 25% → sekarang 1%

## [2] osu!std — Aim Map Di-buff (Vanilla + Relax)

Formula lama gagal membedakan map "jump/aim" dari map "stream". Map dengan BPM rendah + AR tinggi (contoh: AR 9.5, BPM 155) sekarang diakui sebagai aim map.

**Map 6★ nomod, AR 9.5, BPM 155, FC 99%:**
- Vanilla: 292pp → 422pp (+44%)
- Relax: 292pp → 419pp (+44%)

## [3] Relax — Stream Map Dikoreksi

Di relax, tapping otomatis, jadi speed bukan skill yang diuji. Sebelumnya `speed_pp` tetap dihitung, memberikan bonus tidak fair untuk stream map di relax.

Stream map di relax kena nerf; aim map tidak terpengaruh.

**Map 6★ nomod, BPM 240, FC 99%:**
- Relax: 248pp → 185pp (-25%)
- Vanilla stream map: tidak berubah
