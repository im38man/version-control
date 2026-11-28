/* =====================================================================
   keyword.js  —  Pesan otomatis & balasan otomatis untuk "Tanya Cepat" (pesan.html)
   Edit file ini saja; pesan.html tidak perlu diubah.

   RINGKASAN
   - config   : nama, status, catatan di bawah jawaban, balasan cadangan, kecepatan mengetik.
   - auto     : PESAN OTOMATIS yang dikirim bot sendiri saat percakapan dibuka.
   - tabs     : kategori tombol "Tanya cepat". Tiap item = tombol + kata kunci + jawaban.
   - replies  : BALASAN OTOMATIS tambahan berdasarkan kata kunci (tanpa tombol), mis. sapaan.
   - fallback : balasan bila tidak ada kata kunci yang cocok (ada di config).

   CARA MENAMBAH
   1) Pesan otomatis : tambah { after: 0, text: '...' } di `auto`.
        after = detik setelah percakapan dibuka (0 = langsung ada saat dibuka).
        ifNoReply: true = hanya dikirim jika pengunjung belum mengetik apa pun.
   2) Balasan kata kunci : tambah { k: ['kata1','kata2'], a: '...' } di `replies`.
   3) Tombol cepat baru : tambah { q: 'Teks tombol', k: [...], a: '...' } di `items` pada tab.
   4) Kategori baru : tambah { id:'baru', label:'Nama', icon:'fa-star', items:[...] } di `tabs`.

   CATATAN
   - Pencocokan: huruf besar/kecil diabaikan; pesan pengunjung dicek apakah MENGANDUNG kata kunci.
     Kata kunci yang lebih panjang bernilai lebih tinggi, jadi frasa spesifik menang atas kata pendek.
   - Teks memakai backtick (`...`) agar bisa multi-baris. Baris baru = baris baru di chat.
   - Tautan: tulis [teks](url), mis. [halaman Kontak](index.html#/kontak).
   - Ikon memakai Font Awesome (mis. fa-chart-line, fa-gem, fa-rocket).
   ===================================================================== */
window.KEYWORD = {

  config: {
    name: 'Tanya Cepat',
    status: 'Balasan otomatis · Trading, Investasi, Bisnis',
    note: 'Informasi edukasi umum, bukan saran investasi atau ajakan transaksi. Trading dan investasi berisiko rugi.',   // kosongkan '' untuk menyembunyikan
    typingMin: 750,      // lama animasi "mengetik" (milidetik): minimum
    typingMax: 1200,     // dan maksimum
    fallback: `Saya belum menemukan jawaban untuk kata kunci itu. Coba pilih salah satu pertanyaan cepat di atas, atau gunakan kata seperti: stop loss, DCA, diversifikasi, cash flow, BEP. Untuk pertanyaan khusus, hubungi saya lewat halaman Kontak.`
  },

  /* ---------- PESAN OTOMATIS (bot yang mulai bicara) ---------- */
  auto: [
    { after: 0, text: 'Halo! Pilih pertanyaan cepat di bawah atau ketik kata kunci seputar trading, investasi, dan bisnis.' },
    { after: 45, ifNoReply: true, text: 'Masih bingung mau tanya apa? Coba ketik: stop loss, DCA, cash flow, atau BEP. Untuk mencoba latihan, buka [Simulator Backtest](backtest/trading.html).' }
  ],

  /* ---------- KATEGORI & TOMBOL TANYA CEPAT ---------- */
  tabs: [
    {
      id: 'trading', label: 'Trading', icon: 'fa-chart-line',
      items: [
      {
        q: 'Apa itu stop loss?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['stop loss', 'sl', 'batas rugi', 'cut loss'],
        a: `Stop loss adalah order otomatis yang menutup posisi saat harga menyentuh batas kerugian yang sudah kamu tentukan.
• Tentukan sebelum masuk posisi, bukan saat sudah rugi.
• Letakkan berdasarkan struktur harga (support/resistance), bukan sekadar angka nyaman.
• Pilih ukuran posisi agar rugi per transaksi kecil terhadap total modal.`
      },
      {
        q: 'Apa itu risk reward?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['risk reward', 'rr', 'risk/reward', 'rasio'],
        a: `Risk reward membandingkan potensi rugi dengan potensi untung dalam satu transaksi. Contoh 1:2 berarti risiko 1 untuk target untung 2.
• Dengan rasio 1:2, kamu tidak perlu menang di semua transaksi agar hasil bersih positif.
• Tetap perhitungkan biaya transaksi dan slippage.`
      },
      {
        q: 'Cara mulai trading',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['mulai trading', 'pemula', 'belajar trading', 'trading pemula'],
        a: `Langkah awal yang umum:
1. Pelajari dasar pasar dan istilah (lot, leverage, spread).
2. Latihan di akun demo sampai punya rencana yang konsisten.
3. Tulis trading plan: instrumen, jam, entry, stop loss, target.
4. Mulai dengan modal yang siap kamu rugikan.
5. Catat semua transaksi di jurnal dan evaluasi rutin.`
      },
      {
        q: 'Teknikal vs fundamental',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['teknikal', 'fundamental', 'analisis'],
        a: `Analisis teknikal membaca pergerakan harga dan pola (chart, indikator) untuk menentukan waktu masuk dan keluar. Analisis fundamental menilai nilai wajar lewat data ekonomi, laporan keuangan, dan berita.
Banyak trader menggabungkan keduanya: fundamental untuk arah besar, teknikal untuk timing.`
      },
      {
        q: 'Apa itu money management?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['money management', 'manajemen risiko', 'manajemen modal', 'risiko'],
        a: `Money management adalah aturan mengatur modal dan risiko agar bisa bertahan lama di pasar.
• Batasi risiko per transaksi (banyak trader memakai sekitar 1–2% modal sebagai pedoman).
• Batasi kerugian harian atau mingguan.
• Jangan menambah ukuran posisi karena emosi.`
      }
      ]
    },
    {
      id: 'investasi', label: 'Investasi', icon: 'fa-gem',
      items: [
      {
        q: 'Apa itu diversifikasi?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['diversifikasi', 'sebar', 'portofolio'],
        a: `Diversifikasi adalah menyebar dana ke beberapa instrumen atau sektor agar risiko tidak menumpuk di satu tempat.
• Contoh: kombinasi saham, obligasi, reksa dana, emas, dan dana darurat.
• Menyebar tidak menghilangkan risiko, tetapi mengurangi dampak satu aset yang jatuh.`
      },
      {
        q: 'DCA itu apa?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['dca', 'dollar cost', 'cicil', 'rutin'],
        a: `Dollar Cost Averaging (DCA) adalah berinvestasi dalam nominal tetap secara rutin (mis. tiap bulan), tanpa mencoba menebak waktu terbaik.
• Harga beli rata-rata menjadi lebih halus saat pasar naik-turun.
• Cocok untuk membangun kebiasaan jangka panjang.`
      },
      {
        q: 'Saham vs reksa dana',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['saham', 'reksa dana', 'reksadana', 'obligasi'],
        a: `Saham adalah kepemilikan sebagian perusahaan, kamu memilih sendiri emitennya. Reksa dana mengumpulkan dana banyak investor yang dikelola manajer investasi dan sudah terdiversifikasi.
• Saham: kontrol lebih besar, perlu riset lebih banyak, fluktuasi lebih tajam.
• Reksa dana: lebih praktis untuk pemula, ada biaya pengelolaan.`
      },
      {
        q: 'Apa itu compounding?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['compounding', 'bunga majemuk', 'majemuk'],
        a: `Compounding (bunga majemuk) adalah keuntungan yang ikut menghasilkan keuntungan baru. Efeknya terasa besar jika waktu panjang.
• Mulai lebih awal sering lebih penting daripada nominal besar.
• Konsistensi dan menahan biaya rendah membantu hasil jangka panjang.`
      },
      {
        q: 'Dana darurat dulu?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['dana darurat', 'darurat'],
        a: `Dana darurat adalah cadangan kas untuk kebutuhan mendesak, disimpan di instrumen yang mudah dicairkan. Banyak perencana keuangan menyarankan beberapa bulan pengeluaran sebelum berinvestasi di aset berisiko, sesuaikan dengan kondisimu.`
      }
      ]
    },
    {
      id: 'bisnis', label: 'Bisnis', icon: 'fa-rocket',
      items: [
      {
        q: 'Cara mulai bisnis',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['mulai bisnis', 'memulai usaha', 'usaha baru', 'bisnis pemula'],
        a: `Langkah awal yang umum:
1. Temukan masalah nyata yang ingin diselesaikan.
2. Validasi ke calon pelanggan sebelum menghabiskan modal.
3. Buat versi sederhana (MVP) dan uji pasar.
4. Hitung modal, biaya tetap, dan harga jual.
5. Mulai kecil, ukur, lalu kembangkan.`
      },
      {
        q: 'Apa itu cash flow?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['cash flow', 'arus kas', 'cashflow'],
        a: `Arus kas adalah pergerakan uang masuk dan keluar bisnis. Bisnis yang untung di atas kertas tetap bisa gagal jika kasnya habis.
• Pantau kas mingguan.
• Percepat penagihan, atur jadwal pembayaran.
• Sisihkan cadangan kas untuk beberapa bulan operasional.`
      },
      {
        q: 'Apa itu BEP?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['bep', 'break even', 'titik impas', 'impas'],
        a: `Break Even Point (BEP) adalah titik saat total pendapatan sama dengan total biaya, sehingga belum untung dan belum rugi.
Rumus unit: BEP = biaya tetap ÷ (harga jual per unit − biaya variabel per unit).
Berguna untuk menentukan target penjualan minimum dan harga.`
      },
      {
        q: 'Strategi pemasaran awal',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['pemasaran', 'marketing', 'promosi', 'branding'],
        a: `Untuk bisnis tahap awal:
• Tentukan satu segmen pelanggan yang jelas.
• Fokus pada satu atau dua kanal (mis. media sosial dan rekomendasi).
• Bangun bukti sosial: testimoni dan studi kasus.
• Ukur biaya mendapatkan pelanggan dan ulangi yang efektif.`
      },
      {
        q: 'Modal atau pinjaman?',                                  // teks tombol cepat (juga dianggap sebagai kata kunci)
        k: ['modal', 'pinjaman', 'utang', 'pendanaan'],
        a: `Modal sendiri memberi kendali penuh tetapi pertumbuhan lebih lambat. Pinjaman atau investor mempercepat pertumbuhan, tetapi ada kewajiban bayar atau pembagian kepemilikan.
Pertimbangkan arus kas, kemampuan membayar cicilan, dan tahap bisnis sebelum memilih.`
      }
      ]
    }
  ],

  /* ---------- BALASAN OTOMATIS TAMBAHAN (tanpa tombol) ---------- */
  replies: [
    { k: ['halo', 'hai', 'selamat pagi', 'selamat siang', 'selamat sore', 'selamat malam', 'assalamualaikum'],
      a: 'Halo! Senang bertemu. Silakan pilih tombol pertanyaan cepat atau ketik kata kunci seperti stop loss, DCA, atau cash flow.' },
    { k: ['terima kasih', 'makasih', 'thanks', 'thx'],
      a: 'Sama-sama! Kalau ada pertanyaan lain, tinggal ketik di sini.' },
    { k: ['backtest', 'simulator', 'latihan', 'demo'],
      a: 'Kamu bisa berlatih di [Simulator Backtest](backtest/trading.html): candlestick real-time, buy/sell, serta zona supply dan demand. Datanya simulasi, bukan pasar nyata.' },
    { k: ['kontak', 'hubungi', 'whatsapp', 'email', 'telegram'],
      a: 'Untuk pertanyaan khusus, hubungi lewat [halaman Kontak](index.html#/kontak) atau media sosial di bagian bawah beranda.' },
    { k: ['aplikasi', 'app store', 'play store', 'unduh', 'download'],
      a: 'Aplikasi MANTrading bisa diunduh lewat App Store dan Google Play. Lihat bagian [Aplikasi](index.html#/aplikasi).' }
  ]
};
