# EMBERLINE — cocokkan brief slot demi slot (langkah 7, 20 Des 2026)

Brief resmi `best-flight-game-20261220-1200` dibaca ulang dari API
make.fun 20 Des 20.07 WITA: game terbang orisinal lengkap, desktop
browser dari file statis tanpa network, keyboard + mouse, cockpit atau
chase view di atas terrain yang dikenali, pesawat di frame dengan
instrumen menyala, runway atau target ring di depan, altitude + speed
+ heading di HUD. Repo publik GitHub dibuat setelah lomba buka, lisensi
OSI, `main.ts` Node 22 di root, `vendor/makefun-game.ts` tak diubah,
`game/index.html`, 3–4 screenshot render asli. Pool $100, 50 paid,
gratis, tutup 21 Des 20.00 WITA.

| Slot brief | Bukti di build final | Status |
|---|---|---|
| Chase view (bukan side-view) | `drawGliderChase`: glider dari belakang-atas, sayap panjang, canopy+pilot, fin+stabiliser, banking; terrain perspektif lembah/sungai/desa di depan. Terlihat di shot1–4 | PASS |
| Terrain dikenali | Pegunungan salju, hutan pinus, sungai berkelok, desa timber jendela menyala, lampu ladang | PASS |
| Pesawat di frame, instrumen menyala | Glider besar tengah frame, lantern hidung/wingtip menyala, panel HUD kaca kuningan | PASS |
| Runway atau target ring di depan | Ring lantern + label surat di depan (shot2/3); runway HOME STRIP deret lantern (shot4) | PASS |
| HUD altitude | `ALT 166m` shot2, berubah tiap frame dari terrain−y | PASS |
| HUD speed | `SPEED 108` shot2 | PASS |
| HUD heading hidup | `HDG 094° E` + compass tape shot2/3, `270° W` shot4; tes: 090→berayun >20 nilai→270 | PASS |
| Screenshot 1280×480 asli | 4 shot render kode game sendiri (`?shot=1..4` + canvas renderer), dimensi dicek satu-satu: semua tepat 1280×480, 67–84 KB ≤ 262.144 byte | PASS |
| Kontrol sentuh (audit Andi) | Tombol TURN/CLIMB/DIVE/DROP di canvas, tidak menutupi HUD; tes: touch == keyboard (bentuk ctl sama, penerbangan identik 10 dtk) | PASS |
| Keyboard + mouse | Arrow/Space/P/M/R + pointer (mouse=sentuh) | PASS |
| Offline, tanpa network | Satu `game/index.html`, tes `no network refs` PASS | PASS |
| Game lengkap tamat | Menu→12 sortie→refit→debrief→ending; autopilot 42/42 surat, 10/12 landing, `node test.cjs` ALL PASS | PASS |
| Scope jujur judul | 12 sortie, 3 lembah, 18 surat, 9 angin, 12 refit, 16 feat, 3 mode — semua di data + tes | PASS |
| main.ts + vendor kit tak diubah | `main.ts` 2+ write genuine di window; vendor disalin byte-identik dari kit edisi sebelumnya yang disetujui Andi | PASS |
| README 3 badge + About | README template resmi; About diset saat repo dibuat | PASS (About saat upload) |
| Gratis, orisinal, bukan jiplakan | Entry fee null; konsep/art/nama sendiri | PASS |

Skor struktur jujur dari screenshot final: ~11/14 (P1 momen kuat,
P2 twist energi/thermal mengubah keputusan, P3 nama pendek + angka,
P4 scope paritas, P5 bukti tes + screenshot konsisten, P6 format
brief penuh, P7 pembuka momen+angka). Di bawah klaim 12 — tidak
diinflasi. Gerbang Nendang: judul twist+angka PASS, scope paritas
PASS, twist mengubah cara main PASS, bukti angka PASS, kalibrasi:
lapangan edisi ini baru 14 submission saat buka, 50 paid — peluang
masuk zona bayar realistis bila art chase dinilai setara.

## Poles malam 20 Des (izin Andi, rendering-only)
Tanah irregular + jalan tanah + sungai highlight + kabut lembah,
desa/ring diperbesar terbaca, cap salju asimetris + bayangan lereng,
sayap dihedral dipersempit, title diringkas satu baris scope.
Fisika/HUD heading/touch tidak disentuh. Tes ulang: ALL PASS
42/42 surat, 10/12 landing, touch==keyboard, heading 090→270.
Screenshot render ulang asli 4x tepat 1280x480, 70-99 KB.
Skor struktur jujur sesudah poles: ~12/14 (momen desa/ring dan
kedalaman tanah naik; tetap art canvas, bukan foto/3D).
Belum submit; submit rencana 21 Des 18.07 WITA.

## Poles sinematik 20 Des malam (permintaan Andi, rendering-only)
Dari REFERENCE-SHEET: god-ray senja lembut, anamorphic flare,
kabut lembah berlapis, siluet pinus foreground (depth of field),
colour grade warm/teal, film grain halus, vignette + letterbox
falloff di bawah HUD/touch, desa/ring diperbesar lagi (skala 1,72).
Putaran pertama god-ray/kabut terlalu bergaris — penyebab ditulis,
alpha diturunkan dan tepi dihaluskan, render ulang. Fisika, HUD
heading, touch tidak disentuh. Tes: ALL PASS 42/42 surat, 10/12
landing, touch==keyboard, heading 090→270. Screenshot asli 4x
tepat 1280x480, 82-113 KB. Skor struktur jujur tetap ~12/14 —
grade sinematik naik, desa target masih kecil di staging shot,
tidak diinflasi ke 13. Belum submit; rencana 21 Des 18.07 WITA.

## Poles final 21 Des pagi (pertanyaan Andi, rendering-only)
Diagnosis sebelum fix: desa target shot2 kecil dan sebagian tertutup
ring/sayap, label nama di bawah rumah kepotong sayap, tanah depan
gelap/flat karena alpha patch ladang terlalu tipis. Fix terarah:
desa target skala 1,5x dari skala desa biasa + kolam cahaya lantern +
jendela menyala, label nama desa target dipindah di atas atap dan
di-clamp dalam frame, ring diperkecil (92→64) dan dinaikkan
(168→215) supaya tidak menutupi desa, label surat di-clamp, patch
ladang/kontur diperkuat + jalur cahaya lantern di tanah depan.
Glider/HUD/touch/heading/fisika tidak disentuh. Tes: ALL PASS
42/42 surat, 10/12 landing, touch==keyboard, heading 090→270.
Screenshot asli render kode game 4x tepat 1280x480, 86-121 KB.
Skor struktur jujur tetap ~12/14 (momen desa sekarang terbaca,
tapi desa masih sebagian di belakang sayap di shot2 — tidak
diinflasi ke 13). Fallback commit 0250ecb tetap aman. Submit
rencana hari ini 21 Des 18.07 WITA, tutup 20.00; bundle submit
wajib memuat sesi poles final ini juga.

## Cek smoothness 21 Des (pertanyaan Andi)
Diagnosis terukur sebelum fix: belok membalik vx seketika
(lompatan 228/frame), speed dipotong seketika 12/frame, trim tidak
pernah kembali ke nol (bank miring terus), frame loop dt tetap
1/60 (layar 120Hz = game 2x cepat). Fix tanpa ubah keseimbangan:
vx di-ease (maks lompatan 9,6/frame), potongan speed seketika
dihapus (maks 0,31/frame saat belok), trim meluruh ke nol dan bank
balik tegak sesudah tombol dilepas, pitch di-ease, delta-time asli
di-clamp 1/240-0,05 dtk. Heading berputar kontinu maks 1,83
derajat/frame (110/dtk), posisi maks 2,3m/frame horizontal dan
1,4m vertikal, tidak ada lompatan. Tes tamat membaik: ALL PASS
42/42 surat, 11/12 landing, touch==keyboard identik.
Screenshot final render ulang 4x 1280x480, 87-121 KB.

## Suara + visual hidup 21 Des pagi (gas Andi 09.08-09.09)
Suara prosedural WebAudio, tanpa file/aset eksternal, offline:
angin filtered-noise loop mengikuti kecepatan udara, dive, dan
thermal (volume maks 0,11, filter 320-1300 Hz), lonceng desa
harmonik hangat dua pukulan saat surat terkirim/desa menyala,
desis lembut masuk thermal, thud landing, beep start dipertahankan.
Mulai hanya sesudah gestur pengguna (autoplay policy), tombol Sound
mematikan semuanya, pause/title/upgrade/debrief/ending menghentikan
angin bersih tanpa loop numpuk, mode ?shot tetap senyap, tanpa
AudioContext jadi no-op tanpa error. Tes mock AudioContext 19/19
PASS: konteks dibuat sekali, restart tidak menumpuk loop, bell
terpicu saat delivery, whoosh thermal, pause/resume, toggle off/on,
title stop, thud landing, shot senyap.
Visual hidup penuh (audit: efek lama ada tapi halus): ledakan
partikel lantern 46 + gelombang cahaya saat desa menyala, debu
landing, partikel di-pool tetap 160 tanpa alokasi per frame,
streamer pita merah/amber berkibar di ujung sayap mengikuti
kecepatan, sayap flex mengikuti kecepatan/bank/gust, motes ember
28 melayang, jendela desa flicker hangat, asap cerobong 4 kepul
naik, kilau sungai bergerak, awan drift waktu + parallax, ember
thermal 20 per kolom lebih cepat/berkilau, sparkle mengorbit ring
target, speed streaks menguat saat dive, debu/daun saat skim
rendah. Fisika/balance/HUD/touch/heading tidak diubah.
Performa: benchmark render canvas software headless 600 frame,
sebelum 47,94 ms/frame sesudah 49,17 ms/frame (+1,23 ms, ~2,6%;
raster software bukan FPS HP — di browser GPU jauh lebih ringan),
FPS tetap mengikuti layar 60/120 dan kecepatan game
Hz-independent. Screenshot render ulang asli kode game 4x tepat
1280x480, 84-117 KB, HUD terbaca, tidak ramai. Tes tamat ulang:
ALL PASS 42/42 surat, 11/12 landing, touch==keyboard identik,
heading 090-270. Skor struktur jujur tetap ~12/14, tidak
diinflasi. Submit hari ini 21 Des 18.07 WITA, tutup 20.00;
bundle submit wajib memuat sesi suara+visual ini juga.

## Tweak jurnal 21 Des 09.43 (gas + izin risiko Andi)
Audit jurnal vs EMBERLINE: dosis juice sudah tergradasi (tanpa
screen shake/flash, burst besar 46 partikel hanya saat delivery,
ambient alpha kecil, angin maks 0,11), onboarding tanpa dinding
teks. Satu celah menit pertama diperbaiki: pesan pembuka
"Catch an ember thermal to climb" (5 dtk) diganti
"Fly through the lantern ring — ember thermals lift you" (6 dtk)
supaya tujuan antar surat lewat ring tertangkap <10 detik pertama,
thermal tetap disebut sebagai alat naik. Debu akhir sortie ditukar
sesuai juice tergradasi: landing sukses 30→42 partikel, crash
42→30 (sebelumnya kebalik). Fisika/HUD/touch/heading tidak diubah.
Screenshot tidak berubah: staging shot1 msgT=0, shot2-4 menimpa
pesan sendiri; md5 shot1-4 identik dengan versi suara+visual,
tetap asli 1280x480, 84-117 KB. Tes ulang: node test.cjs ALL PASS
42/42 surat, 11/12 landing, heading 090→270, touch==keyboard;
node main.ts jalan, dossier tertulis. Skor jujur tetap ~12/14.
Submit hari ini 21 Des 18.07 WITA, tutup 20.00; bundle submit
wajib memuat sesi tweak jurnal ini juga.
