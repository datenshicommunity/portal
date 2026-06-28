---
date: 2026-06-09 05:43:39
title: "Re-Compete System & Web Update"
description: "Dual-overwrite untuk relax, restorasi 92 play yang hilang, dan update web notifications."
image: https://placehold.co/1200x630/6D28D9/FFFFFF.png?text=Re-Compete%20System%20%26%20Web%20Update
category: osu
author: troke12
tag: osu, web, relax
---

Beberapa update besar sudah live:

## 1. Relax Dual-Overwrite & PP Restoration

**Masalah:** Sebelumnya sistem hanya mengoverwrite best play berdasarkan **Numerical Score**. Ini tidak fair untuk **Relax**, di mana FC dengan mod lebih berat (seperti HD DT RX) menghasilkan PP jauh lebih tinggi tetapi berbagi limit skor maksimum yang sama dengan play lebih mudah (seperti HD RX).

**Fix (Dual-Overwrite):** Vanilla lobby tetap menggunakan **Score**-based overwrite, sementara **Relax** lobby sekarang default ke **PP**-based overwrite. Play DT PP tinggi kamu sekarang akan mengoverwrite play lama dengan benar.

**Mass Restoration:** Kami scan database dan safely restore **92 play yang terpengaruh** ke active PP yang seharusnya:
- 🥇 **Rank #1 Relax** (`477`): 12,674 → **13,089 PP (+415!)**
- 🥉 **Rank #3 Relax** (`1618`): 10,175 → **10,977 PP (+802!)**
- 🏅 **Rank #4 Relax** (`2664`): 10,360 → **10,522 PP (+162!)**

## 2. Web — Notifications & Settings Refactor

- **Rich Notification Toasts:** Toast notifikasi sekarang konsisten di **pojok kanan atas** halaman dengan warna yang jelas — success hijau, error merah.
- **Profile Settings Bug Fix:** Fixed validasi `"Custom badge requires donor"` yang mencegah user biasa (non-donor) menyimpan setting AKA dan Favorite Mode.
