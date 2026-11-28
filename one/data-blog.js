/* =====================================================================
   DATA BLOG — edit file ini saja untuk mengubah isi blog.
   Dipakai oleh: index.html (artikel terbaru di Beranda) dan blog.html.

   Cara pakai:
   - Tambah artikel: salin satu blok { ... } di `posts`, lalu ubah isinya.
   - Urutan penulisan bebas. Situs otomatis mengurutkan dari tanggal TERBARU.
   - `date` wajib format  TAHUN-BULAN-TANGGAL  (contoh: '2026-11-27').
   - `id` harus unik, huruf kecil tanpa spasi (contoh: 'jurnal-trading').
   - Sembunyikan sementara: tambahkan  draft: true  pada artikel.

   Format isi artikel (`text`): satu string = satu paragraf.
     '## Judul bagian'     -> sub judul
     '- Poin daftar'       -> daftar (baris berurutan digabung jadi satu daftar)
     '> Kutipan'           -> kutipan
     **tebal**             -> teks tebal
     [teks tautan](https://alamat.com)  -> tautan
   ===================================================================== */
window.BLOG = {

  config: {
    homeCount: 3,                       // jumlah artikel terbaru di Beranda
    perPage: 6,                         // jumlah artikel per muatan di halaman blog
    readLabel: 'Baca selengkapnya',     // teks tombol bawaan bila `button.label` kosong
    disclaimer: 'Konten blog bersifat edukasi umum dan bukan merupakan saran investasi atau ajakan membeli/menjual instrumen keuangan apa pun. Trading dan investasi mengandung risiko kerugian.'
  },

  posts: [

    {
      id: 'backtest-dasar',
      date: '2026-11-29',
      title: 'Backtest: Uji Strategi Sebelum Pakai Uang Sungguhan',
      category: 'Trading',
      img: 'https://picsum.photos/seed/blog-backtest/1200/750',
      excerpt: 'Apa itu backtest, bagaimana cara melakukannya, dan coba langsung di simulator bergaya MT5 dengan zona supply, demand, serta pola RBR, DBD, RBD, DBR.',
      link: '',
      button: { label: 'Coba Simulator Backtest', url: 'backtest/trading.html' },
      text: [
        '**Backtest** adalah menguji aturan trading pada data masa lalu (atau data simulasi) untuk melihat bagaimana hasilnya jika aturan itu dijalankan secara konsisten. Tujuannya bukan mencari strategi yang selalu menang, tetapi mengetahui **kelebihan, kelemahan, dan risikonya** sebelum memakai uang sungguhan.',
        '## Langkah backtest',
        '- Tulis aturan yang jelas: kapan masuk, di mana stop loss, di mana target, dan berapa ukuran posisi',
        '- Jalankan candle demi candle tanpa melihat ke depan',
        '- Catat setiap transaksi di jurnal, termasuk spread dan biaya',
        '- Hitung metrik, lalu bandingkan dengan ekspektasi awal',
        '## Metrik yang perlu dibaca',
        '- **Win rate**: persentase transaksi yang untung',
        '- **Profit factor**: total profit dibagi total kerugian; di atas 1 berarti secara bersih untung',
        '- **Max drawdown**: penurunan terdalam dari puncak ekuitas, ukuran tekanan mental dan modal',
        '- **Expectancy**: rata-rata hasil per transaksi; win rate tinggi belum tentu menguntungkan jika kerugian rata-rata lebih besar',
        '## Jebakan yang sering terjadi',
        '- **Overfitting**: aturan terlalu disesuaikan dengan data lama sehingga gagal di data baru',
        '- **Look-ahead bias**: tanpa sadar memakai informasi yang belum ada saat keputusan dibuat',
        '- Mengabaikan spread, slippage, dan komisi',
        '- Sampel terlalu sedikit sehingga hasil hanya kebetulan',
        '## Supply dan demand',
        '**Demand** adalah area tempat pembeli sebelumnya mendorong harga naik; **supply** adalah area tempat penjual mendorong harga turun. Saat harga kembali ke area itu, harga cenderung **mantul**, tetapi zona juga bisa **tembus**. Karena itu setiap zona perlu stop loss.',
        '## Struktur Rally, Base, Drop',
        '- **RBR** (Rally-Base-Rally): lanjutan naik, membentuk zona demand',
        '- **DBD** (Drop-Base-Drop): lanjutan turun, membentuk zona supply',
        '- **RBD** (Rally-Base-Drop): pembalikan turun, membentuk zona supply',
        '- **DBR** (Drop-Base-Rally): pembalikan naik, membentuk zona demand',
        '## Coba sendiri',
        'Simulator di bawah menampilkan candlestick yang bervariasi, bisa buy dan sell seperti di MT5, lengkap dengan zona supply/demand serta label pola. Gunakan **seed** yang sama untuk mengulang skenario dan membandingkan keputusan Anda.',
        '> Catatan: harga di simulator dibuat acak oleh program, bukan pasar nyata. Hasilnya tidak menjamin hasil di pasar sungguhan dan bukan saran investasi.'
      ]
    },

    {
      id: 'jurnal-trading',
      date: '2026-11-27',                                   // tanggal terbit
      title: 'Kenapa Jurnal Trading Lebih Penting daripada Strategi',
      category: 'Trading',
      img: 'https://picsum.photos/seed/blog-jurnal/1200/750', // gambar sampul (URL atau file, mis. 'img/jurnal.jpg')
      excerpt: 'Strategi bisa berganti, tetapi kebiasaan mencatat dan mengevaluasi transaksi membuat Anda terus berkembang.',
      link: '',                                             // kosong = buka halaman artikel di blog.html; isi URL = buka URL itu
      button: { label: 'Baca selengkapnya', url: '' },       // tombol di kartu; `url` diisi = juga tampil sebagai tombol aksi di akhir artikel
      text: [
        'Banyak trader pemula sibuk mencari strategi terbaik, padahal pembeda jangka panjang sering kali bukan strateginya, melainkan kebiasaan **mengevaluasi diri**.',
        '## Apa yang dicatat?',
        '- Alasan masuk dan rencana keluar sebelum transaksi dieksekusi',
        '- Ukuran posisi, stop loss, dan target',
        '- Hasil akhir serta kondisi emosi saat transaksi berjalan',
        '- Apakah transaksi mengikuti rencana atau menyimpang',
        '## Kenapa jurnal membantu',
        'Tanpa catatan, ingatan cenderung selektif: kita ingat transaksi besar dan melupakan pola kesalahan kecil yang berulang. Jurnal mengubah perasaan menjadi data yang bisa dievaluasi.',
        '## Rutinitas sederhana',
        'Luangkan 15 menit setiap akhir pekan untuk membaca ulang jurnal. Cari satu kesalahan yang paling sering muncul, lalu buat satu aturan perbaikan untuk minggu berikutnya.',
        '> Anda tidak bisa mengendalikan pasar, tetapi Anda bisa mengendalikan proses.'
      ]
    },

    {
      id: 'dca-vs-lump-sum',
      date: '2026-11-20',
      title: 'DCA vs Lump Sum: Mana yang Cocok untuk Pemula?',
      category: 'Investasi',
      img: 'https://picsum.photos/seed/blog-dca/1200/750',
      excerpt: 'Dua cara masuk ke pasar dengan kelebihan berbeda. Pahami dulu karakternya sebelum memilih.',
      link: '',
      button: { label: 'Baca selengkapnya', url: '' },
      text: [
        'Saat dana sudah tersedia, ada dua pendekatan umum: menanamkan sekaligus (**lump sum**) atau mencicil secara berkala (**DCA**, dollar cost averaging).',
        '## Lump sum',
        'Seluruh dana langsung masuk ke pasar. Dalam banyak studi historis di pasar yang cenderung naik, cara ini sering memberi hasil rata-rata lebih tinggi karena uang lebih lama berada di pasar. Risikonya, Anda bisa masuk tepat sebelum pasar turun.',
        '## DCA',
        'Dana dibagi menjadi nominal tetap dan ditanam rutin, misalnya tiap bulan. Harga beli rata-rata menjadi lebih halus dan Anda tidak perlu menebak waktu terbaik.',
        '## Mana yang cocok?',
        '- Jika penghasilan datang rutin tiap bulan, DCA hampir otomatis terjadi.',
        '- Jika punya dana besar sekaligus dan toleransi risiko tinggi, lump sum bisa dipertimbangkan.',
        '- Jika mudah cemas melihat pasar turun, DCA membantu menjaga disiplin.',
        'Tidak ada jawaban tunggal. Pilih yang paling bisa Anda jalankan secara konsisten.'
      ]
    },

    {
      id: 'lima-pertanyaan-bisnis',
      date: '2026-11-12',
      title: '5 Pertanyaan yang Perlu Dijawab Sebelum Memulai Bisnis',
      category: 'Bisnis',
      img: 'https://picsum.photos/seed/blog-bisnis/1200/750',
      excerpt: 'Sebelum mengeluarkan modal, uji ide bisnis Anda dengan lima pertanyaan sederhana ini.',
      link: '',
      button: { label: 'Baca selengkapnya', url: '' },
      text: [
        'Banyak bisnis gagal bukan karena kurang kerja keras, tetapi karena ide belum diuji. Lima pertanyaan berikut membantu menyaring ide sejak awal.',
        '## 1. Masalah apa yang diselesaikan?',
        'Bisnis yang kuat berangkat dari masalah nyata, bukan sekadar produk yang menarik bagi pendirinya.',
        '## 2. Siapa pelanggan Anda?',
        'Semakin spesifik, semakin mudah menentukan pesan dan kanal pemasaran.',
        '## 3. Kenapa mereka mau membayar?',
        'Apa yang membuat Anda dipilih dibanding alternatif yang sudah ada, termasuk tidak membeli apa pun?',
        '## 4. Berapa modal dan kapan balik modal?',
        'Hitung biaya tetap, biaya variabel, dan titik impas (BEP) agar target penjualan jelas.',
        '## 5. Apa rencana jika gagal?',
        'Tentukan batas kerugian yang sanggup ditanggung dan titik evaluasi, sama seperti stop loss dalam trading.'
      ]
    },

    {
      id: 'rasio-laporan-keuangan',
      date: '2026-10-30',
      title: 'Membaca Laporan Keuangan: 3 Rasio Dasar untuk Investor',
      category: 'Investasi',
      img: 'https://picsum.photos/seed/blog-rasio/1200/750',
      excerpt: 'Margin laba, ROE, dan DER: tiga rasio sederhana untuk mulai menilai kesehatan sebuah perusahaan.',
      link: '',
      button: { label: 'Baca selengkapnya', url: '' },
      text: [
        'Laporan keuangan terlihat rumit, tetapi tiga rasio berikut bisa menjadi pintu masuk bagi investor pemula.',
        '- **Net profit margin** = laba bersih ÷ pendapatan. Menunjukkan seberapa besar laba dari setiap rupiah penjualan.',
        '- **ROE (return on equity)** = laba bersih ÷ ekuitas. Menunjukkan efisiensi perusahaan memakai modal pemegang saham.',
        '- **DER (debt to equity ratio)** = total utang ÷ ekuitas. Menunjukkan seberapa besar perusahaan bergantung pada utang.',
        '## Cara memakainya',
        'Bandingkan dengan perusahaan sejenis di industri yang sama dan lihat tren beberapa tahun, bukan satu periode saja. Angka yang dianggap wajar bisa sangat berbeda antar industri.',
        '> Rasio adalah titik awal riset, bukan kesimpulan.'
      ]
    },

    {
      id: 'emosi-saat-pasar-bergejolak',
      date: '2026-10-18',
      title: 'Mengelola Emosi Saat Pasar Bergejolak',
      category: 'Trading',
      img: 'https://picsum.photos/seed/blog-emosi/1200/750',
      excerpt: 'Takut dan serakah adalah lawan utama trader. Berikut kebiasaan yang membantu tetap tenang.',
      link: '',
      button: { label: 'Baca selengkapnya', url: '' },
      text: [
        'Saat harga bergerak cepat, keputusan yang masuk akal sering berubah menjadi keputusan emosional. Beberapa kebiasaan berikut membantu menjaga kepala tetap dingin.',
        '- Tulis rencana sebelum pasar dibuka, lalu patuhi.',
        '- Kecilkan ukuran posisi saat volatilitas tinggi.',
        '- Beri jeda setelah rugi beruntun, jangan langsung membalas pasar (revenge trading).',
        '- Batasi waktu menatap layar dan notifikasi.',
        '## Ingat tujuan jangka panjang',
        'Satu transaksi hanyalah satu dari ratusan. Fokus pada kualitas proses dan manajemen risiko, bukan hasil satu hari.'
      ]
    },

    {
      id: 'cash-flow-bisnis',
      date: '2026-10-05',
      title: 'Cash Flow: Napas Bisnis yang Sering Terlupakan',
      category: 'Bisnis',
      img: 'https://picsum.photos/seed/blog-cashflow/1200/750',
      excerpt: 'Bisnis yang untung di atas kertas tetap bisa gagal jika kasnya habis. Ini cara menjaganya.',
      link: '',
      button: { label: 'Baca selengkapnya', url: '' },
      text: [
        'Laba dan kas adalah dua hal berbeda. Penjualan yang belum dibayar pelanggan tercatat sebagai pendapatan, tetapi belum bisa dipakai membayar gaji atau pemasok.',
        '## Kebiasaan yang membantu',
        '- Pantau arus kas masuk dan keluar setiap minggu.',
        '- Percepat penagihan dan negosiasikan jadwal pembayaran pemasok.',
        '- Hindari menimbun stok berlebih yang mengunci kas.',
        '- Siapkan cadangan kas untuk beberapa bulan operasional.',
        'Dengan arus kas yang sehat, bisnis punya ruang bernapas untuk bertumbuh dan menghadapi kejutan.'
      ]
    }

  ]
};
