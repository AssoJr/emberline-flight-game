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
