---
date: 2026-06-28 09:46:28
title: "Relax PP Overhaul"
description: "PP relax sekarang menggunakan full star rating — aim/speed split dihapus, semua SR dihitung sebagai aim difficulty."
image: https://placehold.co/1200x630/6D28D9/FFFFFF.png?text=Relax%20PP%20Overhaul
category: osu
author: troke12
tag: osu, pp, relax
---

Kami telah melakukan beberapa perbaikan besar pada sistem kalkulasi PP di mode Relax. Berikut perubahan yang sudah live:

## Perubahan Terbesar

Relax PP sekarang menggunakan **full star rating** map untuk kalkulasi PP. Sebelumnya, sistem memisahkan star rating menjadi komponen *aim* dan *speed* — padahal karena Relax mengotomatisasi tapping, **seluruh star rating adalah aim difficulty**. Masalah ini paling terasa di map DT dengan BPM tinggi, di mana sebelumnya hanya 50–65% dari star rating yang terhitung.

**Contoh dampak:**
- 6.67★ DT+HD 96% — 161pp → **1025pp**
- 7.28★ DT 86% — 139pp → **1079pp**

## Perubahan Lain yang Aktif

- **SR multiplier DT/HR untuk relax terpisah dari vanilla** (1.08× DT, 1.05× HR vs vanilla 1.30×/1.10×) — mencegah formula cubic PP meledak di kombinasi mod seperti DT+HR+RX
- **Tidak ada length penalty/bonus** — map TV Size tidak lagi di-nerf, map panjang tidak dapat bonus ekstra. A map is a map.
- **Overall multiplier: 0.75×** — dikalibrasi mengacu pada Gatari/Akatsuki sebagai referensi

Semua score lama sudah di-recalculate. Cek profil kamu untuk melihat PP yang sudah diperbarui.

Leaderboard ranking sudah diperbarui sesuai.
