// Semua isi web diatur dari file ini. Tambah / hapus / urutkan karya di sini saja.
// kat: animasi | grafik | lirik | tutorial | stiker
// lagu: judul lagu + penyanyi asli (tampil di kredit produksi)
// utama: true = video pertama di bingkai kamera + garis waktu (pilih satu)
// durasi: m:ss (dipakai garis waktu & kartu)
window.KARYA = [
  { id: "tahun-depan-aja-ya", judul: "Tahun Depan Aja, Ya?", lengkap: "Tahun Depan Aja, Ya? (spesial tahun baru 2027)", kat: "animasi", jenis: "Anime 3D · cerita perantau", durasi: "2:14", baru: "2026-12-31",
    ket: "Dina selalu ngajak lihat kembang api di bukit. Arga selalu lembur. Sampai suatu tahun, nggak ada lagi yang ngajak." },
  { id: "penyiram-rumput", judul: "Penyiram Rumput", lengkap: "Jika Kamu Pasang Penyiram Rumput Otomatis", kat: "animasi", jenis: "Animasi 3D · komedi perumahan", durasi: "2:18", baru: "2026-12-31",
    ket: "Niatnya nyiram rumput, malah ngirim tetangga ke orbit." },
  { id: "gerbang-otomatis", judul: "Gerbang Otomatis", lengkap: "Jika Kamu Pasang Gerbang Otomatis", kat: "animasi", jenis: "Animasi 3D · komedi perumahan", durasi: "2:16", baru: "2026-12-27",
    ket: "Gerbangnya pinter, cuma salah milih majikan. Pasang biar aman, malah malingnya yang disambut." },
  { id: "wifi-dicuri", judul: "WiFi Dicuri", lengkap: "Jika WiFi Kamu Dicuri Pas Final Bola", kat: "animasi", jenis: "Animasi 3D · komedi perumahan", durasi: "2:49", baru: "2026-12-23",
    ket: "Pas final bola, routernya digondol maling. Satu komplek ikut ngejar, tapi yang dikejar bukan malingnya, melainkan WiFi-nya." },
  { id: "jalan-pintas", judul: "Jalan Pintas", lengkap: "Jika Kamu Menemukan Jalan Pintas untuk Menghindari Macet", kat: "animasi", jenis: "Animasi 3D · komedi jalanan", durasi: "2:14", baru: "2026-12-22",
    ket: "Jalan pintasnya sih pendek, antreannya yang panjang. Pasang papan jalan buntu, malah diikutin konten kreator sampai viral." },
  { id: "polisi-tidur", judul: "Polisi Tidur", lengkap: "Jika Kamu Pasang Polisi Tidur di Depan Rumah", kat: "animasi", jenis: "Animasi 3D · perumahan Amerika", durasi: "2:28", baru: "2026-12-21",
    ket: "Motor udah nggak ada yang ngebut di jalan, sekarang ngebutnya di udara. Lapor ketua komplek, dia datang bawa spanduk kejuaraan." },
  { id: "banjir", judul: "Banjir", lengkap: "Jika Kamu Bikin Rumah Anti Banjir", kat: "animasi", jenis: "Animasi 3D · cerita kampung", durasi: "2:39", utama: true,
    ket: "Lantai ditinggiin, airnya ikut tinggi. Pasang lift, listriknya padam. Akhirnya rumahnya dibikin ngapung sekalian." },
  { id: "grafik-hati", judul: "Grafik Hati", lengkap: "Grafik Hati: aku, kamu, dan dia", kat: "grafik", jenis: "Grafik matematika · diketik dari kode", durasi: "0:37",
    ket: "Kisah cinta yang diceritain lewat grafik tanh, sinh, dan cosh. Semua garisnya diketik dari kode." },
  { id: "kulkas", judul: "Maling Geprek", lengkap: "Dituduh Maling Geprek, Aku Disuruh Ganti 120 Ribu", kat: "animasi", jenis: "Animasi 3D · drama kost", durasi: "1:50",
    ket: "Ayam geprek hilang dari kulkas kos, aku ditagih 120 ribu. Padahal semalam aku cuma masukin semangka." },
  { id: "lirik-laut-kidul", judul: "Laut Kidul", lengkap: "Lirik Laut Kidul versi kode", kat: "lirik", jenis: "Lirik kode · lagu Jawa", durasi: "1:05", lagu: "Laut Kidul (versi DJ)",
    ket: "Lirik lagu Jawa Laut Kidul diketik baris demi baris kayak kode, kata yang lagi dinyanyiin nyala oranye." },
  { id: "gang-sempit", judul: "Gang Sempit", lengkap: "Jika Kamu Tinggal di Gang Sempit Pas Banjir", kat: "animasi", jenis: "Animasi 3D · kamera drone", durasi: "2:31",
    ket: "Beli pompa, airnya pindah ke rumah tetangga. Lima menit kemudian, air yang sama udah tiga kali nyebrang gang." },
  { id: "stickman-karena-wanita", judul: "Karena Wanita", lengkap: "Stickman Karena Wanita (Ada Band)", kat: "lirik", jenis: "Motion graphics · stickman neon", durasi: "0:30", lagu: "Ada Band – Karena Wanita (Ingin Dimengerti)",
    ket: "Dua stickman neon di bawah bulan, geraknya ngikutin lirik reff Karena Wanita dari Ada Band." },
  { id: "terong-terbang", judul: "Terong Terbang", lengkap: "Kenapa Ada Terong Terbang di Pasar Selaping?", kat: "animasi", jenis: "Animasi 3D · gerak benda nyata", durasi: "2:16",
    ket: "Parkiran pasar penuh, motornya mirip semua. Jadi tiap spion diikat balon, dan Bu Ijah pilih terong." },
  { id: "tutorial-stiker", judul: "Tutorial Stiker", lengkap: "Cara Bikin Stiker WA Bergerak", kat: "tutorial", jenis: "Tutorial · rekam layar + suara", durasi: "1:21",
    ket: "Langkah demi langkah bikin stiker WA bergerak, pakai zoom dan teks biar gampang diikuti." },
  { id: "gempa", judul: "Rumah Anti Gempa", lengkap: "Jika Kamu Bikin Rumah Anti Gempa", kat: "animasi", jenis: "Animasi 3D · cerita kampung", durasi: "2:17",
    ket: "Pasang per, rumahnya mantul tiga hari. Akhirnya pakai ban truk isi pasir, cuma kasurnya yang lupa direm." },
  { id: "lirik-dont-be-shy", judul: "Don't Be Shy", lengkap: "Lirik Don't Be Shy versi kode", kat: "lirik", jenis: "Lirik kode · editor 3D miring", durasi: "0:37", lagu: "Tiësto & KAROL G – Don't Be Shy",
    ket: "Lirik Don't Be Shy (Tiësto & KAROL G) jadi kode JavaScript di editor miring, kamera ikut kursor ngetik." },
  { id: "parkir", judul: "Tukang Parkir", lengkap: "Pak Dul Bilang Cuma Geser Dikit, Motorku Sampai Pelaminan", kat: "animasi", jenis: "Animasi 3D · komedi hajatan", durasi: "1:54",
    ket: "Motor kutitip ke tukang parkir paling rajin sekampung. Pas nengok lagi, motorku udah di antara kursi pengantin." },
  { id: "kipas", judul: "23 Kipas", lengkap: "Satu Komplek Nyalain 23 Kipas, yang Adem Cuma Kamarku", kat: "animasi", jenis: "Animasi 3D · trik sehari-hari", durasi: "2:56",
    ket: "Satu komplek nyalain 23 kipas, yang adem cuma kamarku. Rahasianya cuma di mana kipasnya ditaruh." },
  { id: "lirik-kode", judul: "Oh My Love", lengkap: "Lirik Oh My Love versi kode", kat: "lirik", jenis: "Lirik kode · status WA", durasi: "0:18", lagu: "Oh My Love",
    ket: "Lirik diketik jadi fungsi kode, cuaca badai jadi variabel. Dibikin buat status WA." },
  { id: "ayam-dipelet", judul: "Ayam Dipelet", lengkap: "Ayamku Dituduh Dipelet", kat: "animasi", jenis: "Animasi 3D · misteri kampung", durasi: "2:17",
    ket: "Subuh-subuh, Pak Dul jongkok di depan kandang ayamku sambil baca doa, pegang garam satu genggam." },
];

// Kredit produksi yang tampil saat video dibuka (per kategori).
window.KREDIT = {
  animasi: [["Cerita & sutradara", "Alvan ZM"], ["Animasi 3D & edit", "Alvan ZM & tim"], ["Suara & musik", "ElevenLabs"], ["Alat", "three.js · Blender · Remotion"]],
  grafik: [["Ide & kode", "Alvan ZM & tim"], ["Animasi", "Remotion"], ["Huruf", "JetBrains Mono · DM Sans"], ["Lagu", "ditambah lewat fitur musik status"]],
  lirik: [["Ide & animasi", "Alvan ZM & tim"], ["Alat", "Remotion"], ["Lagu", "hak cipta penyanyi aslinya"]],
  tutorial: [["Naskah & rekam layar", "Alvan ZM & tim"], ["Suara", "ElevenLabs"], ["Edit", "Remotion"]],
  stiker: [["Desain & animasi", "Alvan ZM & tim"]],
};

// Jasa + harga. harga kosong = "harga menyesuaikan, tanya dulu".
window.JASA = [
  { nama: "Video animasi pendek", isi: "Cerita 1–2 menit, tokoh 3D, suara, musik, siap upload ke IG, TikTok, YouTube.", harga: "", coret: "" },
  { nama: "Video grafik / lirik kode", isi: "Gaya grafik matematika atau kode yang diketik, cocok buat status dan reels.", harga: "", coret: "" },
  { nama: "Setup asisten AI (Claude Code)", isi: "Dipasang di laptopmu, bisa disuruh dari HP lewat Telegram/WA, diajarin sampai bisa. Udah termasuk akun Pro, kamu cukup siapin akun gratis.", harga: "Rp550rb", coret: "Rp700rb" },
];

// Sosmed. url kosong = tidak ditampilkan.
window.SOSMED = [
  { nama: "Instagram", ikon: "ig", label: "@alvan_zm", url: "https://instagram.com/alvan_zm" },
  { nama: "YouTube", ikon: "yt", label: "azm", url: "" },
  { nama: "Facebook", ikon: "fb", label: "Zianli", url: "" },
];

// Nomor WA tujuan (format 62…), dari abang TG 7597.
window.WA_NOMOR = "62895340457240";

// Sumber inspirasi desain (tampil di bagian Kredit). Semua kode web ditulis ulang sendiri.
window.INSPIRASI = [
  { nama: "Motion Format", url: "https://motionformat.com/motion-course", ambil: "tokoh ngintip, catatan tulisan tangan, bintang berkelip" },
  { nama: "Julia Oleksy, portofolio editor", url: "https://juliaoleksy.com/", ambil: "garis waktu + jarum putar di bawah video" },
  { nama: "Cutroom, template Framer (Raghav)", url: "https://www.framer.com/marketplace/templates/cutroom/", ambil: "tanda REC, adegan/take, sudut bidik" },
  { nama: "Timecode, template Framer (Oussama)", url: "https://www.framer.com/marketplace/templates/timecode/", ambil: "hero sinematik dengan timecode" },
  { nama: "Motion designer portfolio demo (brazilsingh)", url: "https://github.com/brazilsingh/motion-designer-website-portfolio-demo", ambil: "status terima pesanan, rel video 9:16" },
  { nama: "Subhajit portfolio", url: "https://github.com/subhajit4207/Subhajit-Portfolio", ambil: "pratinjau saat kursor nempel, satu video sekali putar" },
  { nama: "motion-portfolio (Samm0707)", url: "https://github.com/Samm0707/motion-portfolio", ambil: "video baru dimuat saat kelihatan" },
  { nama: "ahnaf2410/portofolio", url: "https://github.com/ahnaf2410/portofolio", ambil: "saring kategori + data di satu file" },
  { nama: "Nova Studio, Dribbble (Arsen Igorev)", url: "https://dribbble.com/shots/27727287-Nova-Studio-cinematic-production-website", ambil: "nuansa bioskop gelap (usul Luna)" },
  { nama: "Pinterest, pencarian portofolio editor video", url: "https://id.pinterest.com/search/pins/?q=video%20editor%20portfolio%20website%20dark", ambil: "latar gelap, judul besar, aksen hangat" },
];
