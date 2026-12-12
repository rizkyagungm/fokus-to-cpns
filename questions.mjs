import { revisions } from './question-revisions.mjs';
import { twkPacks } from './bank/twk.mjs';
import { tiuPacks } from './bank/tiu.mjs';
import { tkpPacks } from './bank/tkp.mjs';

const sets = [];

function objective(section, topic, rows) {
  for (const [prompt, correct, distractors, explanation, figure] of rows) {
    const position = (sets.length * 3 + Math.floor(sets.length / 5)) % 5;
    const options = [...distractors];
    options.splice(position, 0, correct);
    const weights = [0, 0, 0, 0, 0];
    weights[position] = 5;
    sets.push({ section, topic, prompt, options, weights, explanation, figure });
  }
}

objective('TWK', 'Nasionalisme', [
  ['Panitia hari nasional hendak memilih kegiatan yang melibatkan warga dari beragam latar belakang. Usulan mana yang paling mencerminkan nasionalisme?', 'Ajak wakil tiap kelompok merancang kegiatan nasional bersama', ['Tetapkan satu tema budaya yang wajib diikuti semua warga', 'Utamakan usulan kelompok terbesar demi mempercepat persiapan', 'Serahkan tema kepada panitia inti agar agenda tetap seragam', 'Pilih konsep sponsor yang dapat diterapkan tanpa konsultasi warga'], 'Keterlibatan yang setara merawat persatuan sekaligus menghargai keberagaman.'],
  ['Seorang siswa menilai bahwa mencintai Indonesia berarti menolak segala kerja sama dengan negara lain. Tanggapan yang tepat adalah …', 'Jalin kerja sama yang mendukung kepentingan dan menjaga kedaulatan negara', ['Terima tawaran kerja sama selama menguntungkan mitra dagang', 'Tunjukkan cinta tanah air terutama dengan mengikuti acara resmi', 'Serahkan keputusan kepada mitra selama proyek memberi manfaat', 'Kurangi hubungan internasional agar identitas nasional tidak berubah'], 'Nasionalisme dapat berjalan seiring dengan kerja sama yang memperhatikan kepentingan dan kedaulatan negara.'],
  ['Warga dua wilayah berbeda memperebutkan akses ke sumber air. Sikap yang mendukung persatuan adalah …', 'Susun kesepakatan dari data kebutuhan air di kedua wilayah', ['Dahulukan wilayah yang mengajukan permintaan lebih awal', 'Gunakan batas administrasi untuk membagi akses sumber air', 'Sediakan kuota yang sama tanpa memeriksa kebutuhan kedua wilayah', 'Tunda pengaturan sampai masing-masing wilayah menyepakati tuntutannya'], 'Kesepakatan yang adil mengutamakan kepentingan bersama dan mengurangi konflik antarkelompok.'],
  ['Museum daerah ingin menumbuhkan rasa kebangsaan pada pengunjung muda. Program yang paling tepat adalah …', 'Kaitkan cerita perjuangan daerah dengan peristiwa nasional', ['Berikan porsi hampir seluruh pameran kepada tokoh setempat', 'Fokuskan pameran pada lambang resmi dan upacara nasional', 'Jadikan hafalan tahun peristiwa sebagai inti kunjungan', 'Gunakan koleksi dari ibu kota sebagai rujukan utama untuk semua daerah'], 'Cerita lokal membantu pengunjung mengenali sumbangan berbagai daerah dalam sejarah nasional.'],
  ['Dalam kampanye produk lokal, tindakan yang mencerminkan nasionalisme secara bertanggung jawab adalah …', 'Jelaskan mutu produk lokal dengan bukti yang dapat diperiksa', ['Bandingkan produk lokal dengan pesaing memakai kesan pribadi', 'Tunda membahas cacat produk sampai kampanye selesai', 'Dahulukan harga murah sebelum memeriksa standar keselamatan', 'Tampilkan ulasan positif sambil menyisihkan kritik dari pembeli'], 'Dukungan kepada produsen lokal tetap harus jujur dan memperhatikan kepentingan konsumen.'],
  ['Saat bencana melanda provinsi lain, komunitas Anda ingin membantu. Pilihan yang paling menunjukkan solidaritas kebangsaan adalah …', 'Salurkan bantuan sesuai kebutuhan yang dikonfirmasi posko', ['Dahulukan warga yang punya ikatan asal dengan komunitas', 'Susun daftar penerima berdasarkan jangkauan unggahan mereka', 'Kirim persediaan yang ada tanpa memeriksa kebutuhan setempat', 'Tawarkan bantuan melalui program timbal balik antarkomunitas'], 'Solidaritas lintas wilayah diwujudkan melalui bantuan yang inklusif dan sesuai kebutuhan.'],
]);

objective('TWK', 'Integritas', [
  ['Rekan meminta Anda menandatangani daftar hadir atas namanya. Respons yang tepat adalah …', 'Tolak permintaan itu dan minta rekan mencatat kehadirannya sendiri', ['Bantu menandatangani jika rekan berjanji segera datang', 'Isi daftar sementara dan perbaiki jika atasan menanyakannya', 'Izinkan rekan meminjam tanda tangan untuk urusan absensi', 'Kosongkan nama pada daftar agar kehadiran rekan tak dibahas'], 'Mencatat kehadiran sebenarnya menjaga kejujuran dan akuntabilitas.'],
  ['Anda menemukan angka dalam laporan publik yang sudah terbit ternyata keliru. Apa yang perlu dilakukan?', 'Laporkan kekeliruan dan terbitkan koreksi yang bisa dilacak', ['Ganti angka di arsip tanpa mencatat adanya revisi', 'Tunggu hingga pembaca meminta klarifikasi tentang angka tersebut', 'Anggap sumbernya aplikasi dan minta unit teknis menangani', 'Tarik laporan dari situs dan biarkan pertanyaan belum terjawab'], 'Koreksi yang dapat ditelusuri menunjukkan tanggung jawab atas informasi yang sudah dipublikasikan.'],
  ['Saudara Anda mengajukan penawaran pada proses pengadaan yang Anda nilai. Tindakan yang paling tepat adalah …', 'Ungkap hubungan keluarga dan mundur dari penilaian terkait', ['Beri nilai rendah agar hubungan keluarga tidak terlihat', 'Tetap menilai selama nama saudara tidak disebut di rapat', 'Sampaikan kriteria internal agar penawaran saudara lebih lengkap', 'Minta saudara menggunakan nama penyedia yang berbeda'], 'Pengungkapan dan pengunduran diri dari penilaian melindungi independensi proses.'],
  ['Anda menerima hadiah dari pemohon sesaat setelah selesai memproses layanannya. Tindakan tepat adalah …', 'Tolak hadiah dan ikuti prosedur penanganan yang berlaku', ['Terima hadiah karena keputusan layanan sudah selesai diproses', 'Terima bila nilainya kecil berdasarkan perkiraan pribadi', 'Taruh hadiah di ruang bersama agar dapat dinikmati para rekan', 'Minta hadiah dikirim ke rumah agar tidak terkait dengan kantor'], 'Hadiah terkait layanan dapat menimbulkan konflik kepentingan dan harus ditangani sesuai prosedur.'],
  ['Pimpinan meminta laporan terlihat lebih baik dengan menghilangkan indikator yang buruk. Apa respons tepat?', 'Sajikan data lengkap beserta konteks dan rencana perbaikannya', ['Sesuaikan angka agar selaras dengan harapan pimpinan', 'Ganti indikator tanpa memberi tahu pembaca laporan', 'Hapus data sumber setelah laporan baru diterbitkan', 'Sesuaikan target agar lebih mendekati hasil yang sudah diketahui'], 'Integritas pelaporan menuntut data yang jujur dan menyediakan konteks untuk evaluasi.'],
  ['Anda menyetujui prosedur keselamatan dalam rapat. Ketika bekerja sendiri, tindakan yang paling konsisten adalah …', 'Ikuti setiap tahap prosedur walau tidak ada pengawas di tempat', ['Lewati beberapa tahap jika pekerjaan sudah mendekati tenggat', 'Lengkapi ceklis berdasarkan ingatan setelah pekerjaan selesai', 'Ikuti seluruh prosedur hanya jika jadwal audit sudah diumumkan', 'Delegasikan pengecekan tanpa mengonfirmasi hasilnya kepada rekan'], 'Integritas tampak melalui konsistensi tindakan dengan komitmen, termasuk ketika tidak diawasi.'],
]);

objective('TWK', 'Bela negara', [
  ['Puskesmas mengajak warga mengikuti pelatihan kesiapsiagaan bencana. Contoh peran bela negara sesuai kapasitas warga adalah …', 'Ikuti pelatihan dan bantu kesiapsiagaan sesuai arahan petugas', ['Ambil peran memimpin kegiatan karena mengenal banyak warga', 'Sebarkan peringatan sebelum memastikan informasi dari puskesmas', 'Serahkan seluruh persiapan kepada pihak berlatar belakang militer', 'Susun prosedur sendiri dan minta petugas menyesuaikan alurnya'], 'Kesiapsiagaan yang terkoordinasi membantu melindungi keselamatan masyarakat sesuai peran warga.'],
  ['Beredar pesan anonim tentang gangguan keamanan. Langkah warga yang bertanggung jawab adalah …', 'Cek sumber resmi dan laporkan informasi yang relevan', ['Teruskan dengan catatan bahwa kabarnya belum terkonfirmasi', 'Bagikan nama yang disebut agar warga dapat mencarinya', 'Kumpulkan warga untuk bertindak sebelum ada konfirmasi resmi', 'Susun ulang pesan tanpa memeriksa sumber agar lebih jelas'], 'Verifikasi mengurangi kepanikan dan jalur resmi membantu penanganan sesuai kewenangan.'],
  ['Seorang relawan kesehatan ingin membantu saat keadaan darurat. Ia sebaiknya …', 'Bantu petugas sesuai kompetensi dan ikuti jalur koordinasi', ['Tangani tindakan di luar kompetensi bila antrean korban panjang', 'Tampilkan rekam medis korban untuk menarik bantuan publik', 'Pilih korban yang dikenal sebelum mengikuti prioritas triase', 'Simpan data korban untuk kegiatan relawan di luar penugasan'], 'Bela negara dapat diwujudkan melalui keahlian sipil yang digunakan sesuai kewenangan dan etika.'],
  ['Contoh kontribusi warga dalam menjaga ketahanan lingkungan adalah …', 'Jaga sumber air dan laporkan pencemaran ke pihak berwenang', ['Batasi sumber air bagi warga yang baru pindah ke wilayah itu', 'Amankan alat yang diduga mencemari tanpa lebih dulu melapor', 'Bakar sampah dekat sungai agar aliran air lebih lancar', 'Serahkan pengawasan lingkungan sepenuhnya kepada aparat'], 'Melindungi sumber daya dan keselamatan bersama merupakan kontribusi sesuai peran warga.'],
  ['Konstitusi menyebut keikutsertaan warga dalam upaya pembelaan negara. Pernyataan yang tepat adalah …', 'Hak setiap warga negara dan kewajiban yang berlaku bagi semuanya', ['Merupakan tanggung jawab yang khusus diberikan kepada pejabat pusat', 'Merupakan hak warga yang baru dapat digunakan pada masa perang', 'Merupakan kewajiban yang melekat pada aparatur sipil negara saja', 'Merupakan ketentuan yang meniadakan hak sipil dalam keadaan damai'], 'Pasal 27 ayat (3) UUD 1945 menyatakan keikutsertaan dalam upaya pembelaan negara sebagai hak dan kewajiban warga.'],
  ['Dalam latihan evakuasi, Anda mendapat tanggung jawab mendata warga. Tindakan yang tepat adalah …', 'Catat warga di titik kumpul beserta kebutuhan mereka yang memerlukan bantuan untuk bergerak', ['Dahulukan anggota keluarga dalam daftar warga yang dihitung', 'Fokus pada peserta yang sudah tiba sendiri di titik kumpul', 'Laporkan jumlah berdasarkan perkiraan tanpa mencatat kebutuhan', 'Bagikan data warga secara lengkap ke grup komunikasi umum'], 'Pendataan yang inklusif dan aman membantu petugas merencanakan perlindungan warga.'],
]);

objective('TWK', 'Empat konsensus kebangsaan', [
  ['Sebuah forum kelurahan mempertemukan warga berbeda keyakinan untuk memutuskan jadwal pemakaian fasilitas umum. Praktik yang mencerminkan Bhinneka Tunggal Ika adalah …', 'Susun jadwal lewat dialog dengan memperhatikan semua kelompok', ['Jadikan pilihan kelompok mayoritas sebagai satu-satunya pertimbangan', 'Pisahkan jadwal kelompok menurut asumsi panitia tentang kebutuhannya', 'Cadangkan fasilitas hanya bagi kelompok dengan kegiatan rutin', 'Satukan semua kegiatan ke dalam agenda yang sama tanpa diskusi'], 'Bhinneka Tunggal Ika merawat persatuan dengan menghormati perbedaan.'],
  ['Dalam pembentukan kebijakan, sila keempat Pancasila paling langsung diwujudkan dengan …', 'Pertimbangkan alasan pihak terdampak dalam musyawarah bersama', ['Bahas usulan hanya dengan pejabat yang telah menyatakan dukungan', 'Batasi masukan pada tahap setelah kebijakan selesai disusun', 'Tetapkan hasil terlebih dahulu untuk memperlancar pertemuan', 'Utamakan suara dari pihak yang membiayai pelaksanaan kebijakan'], 'Sila keempat mengedepankan kebijaksanaan dalam permusyawaratan dan perwakilan.'],
  ['Dua peraturan bertentangan, dan salah satunya melampaui batas yang ditetapkan konstitusi. Dokumen yang menjadi pijakan tertinggi sebagai hukum dasar tertulis adalah …', 'UUD Negara Republik Indonesia Tahun 1945', ['Peraturan Pemerintah Republik Indonesia', 'Peraturan Daerah di Tingkat Provinsi', 'Peraturan Presiden Republik Indonesia', 'Peraturan Menteri di Bidang Terkait'], 'UUD 1945 merupakan hukum dasar tertulis dalam susunan ketatanegaraan Indonesia.'],
  ['Otonomi daerah berjalan dalam Negara Kesatuan Republik Indonesia. Implikasi yang tepat adalah …', 'Daerah menjalankan urusan pemerintahan yang menjadi kewenangannya dalam kerangka negara kesatuan', ['Daerah menjalankan kedaulatan sendiri untuk urusan pemerintahannya', 'Daerah dapat mengesampingkan aturan nasional dalam semua urusan', 'Daerah mengatur hubungan diplomatik dengan pemerintah negara lain', 'Pusat menyerahkan penentuan seluruh pembagian urusan kepada daerah'], 'Otonomi memberi kewenangan pemerintahan tertentu kepada daerah dalam kesatuan negara.'],
  ['Pemerintah memperbaiki akses pendidikan di wilayah dengan fasilitas terbatas. Nilai yang paling langsung tercermin adalah …', 'Keadilan sosial bagi seluruh rakyat Indonesia', ['Kebebasan daerah untuk menetapkan ketentuan tanpa batas', 'Keseragaman kebutuhan pendidikan di seluruh daerah Indonesia', 'Persamaan peran pemerintah pusat dan pemerintah daerah', 'Pengutamaan wilayah berdasarkan banyaknya warga yang memilih'], 'Perbaikan akses membantu warga menikmati kesempatan yang lebih adil.'],
  ['Dokumen mana yang menegaskan bentuk Indonesia sebagai negara kesatuan yang berbentuk republik?', 'Pasal 1 ayat (1) UUD 1945', ['Pasal 27 ayat (3) UUD 1945', 'Pasal 30 ayat (1) UUD 1945', 'Pasal 32 ayat (1) UUD 1945', 'Pasal 36 UUD 1945'], 'Pasal 1 ayat (1) mengatur bentuk negara kesatuan dan bentuk pemerintahan republik.'],
]);

objective('TWK', 'Bahasa Indonesia', [
  ['Pilih kalimat pengumuman yang paling efektif.', 'Peserta wajib membawa kartu ujian dan identitas asli.', ['Para peserta-peserta wajib membawa kartu ujian dan identitas.', 'Setiap peserta masing-masing membawa kartu dan identitasnya.', 'Kepada peserta agar supaya membawa kartu dan identitas asli.', 'Peserta diwajibkan untuk harus membawa kartu dan identitas.'], 'Kalimat efektif memiliki struktur jelas dan menghindari pengulangan makna.'],
  ['Pilih penulisan yang tepat untuk kata depan dan imbuhan.', 'Laporan itu ditandatangani di kantor.', ['Laporan itu di tandatangani dikantor.', 'Laporan itu ditandatangani dikantor.', 'Laporan itu di tandatangani di kantor.', 'Laporan itu ditanda tangani dikantor.'], 'Imbuhan di- ditulis serangkai, sedangkan kata depan di diikuti spasi.'],
  ['Layanan tatap muka ditutup Jumat untuk pemeliharaan. Layanan daring tetap aktif dan tatap muka dibuka lagi Senin. Simpulan yang sesuai adalah …', 'Pada Jumat layanan daring tetap dapat digunakan oleh warga.', ['Semua layanan berhenti sejak Jumat hingga Senin.', 'Layanan tatap muka masih dapat diakses pada Jumat.', 'Warga baru dapat menggunakan layanan daring pada Senin.', 'Pemeliharaan dilakukan setelah kantor buka kembali Senin.'], 'Teks menyatakan layanan daring tetap aktif saat layanan tatap muka ditutup.'],
  ['Pilih kalimat yang tepat untuk permohonan resmi.', 'Kami mohon Bapak menyampaikan konfirmasi paling lambat 18 Januari.', ['Kami minta bapak segera konfirmasi, ya, sebelum lewat 18 Januari.', 'Konfirmasi harap dikirim secepat-cepatnya banget pada Januari ini.', 'Bapak bisa kasih balasan kalau sempat sebelum tanggal 18 Januari.', 'Kami mau Bapak kirim konfirmasi paling lambat tanggal 18 Januari, dong.'], 'Kalimat resmi menggunakan pilihan kata baku, sapaan tepat, dan tenggat yang jelas.'],
  ['Pilih kata baku yang tepat untuk melengkapi kalimat “Tim melakukan ___ risiko sebelum kegiatan.”', 'analisis', ['analisa', 'analisys', 'análisis', 'analizis'], 'Analisis merupakan bentuk baku untuk kegiatan penguraian dan penelaahan.'],
  ['“Waktu tunggu turun dari 40 menjadi 30 menit setelah perubahan jadwal. Data hanya mencakup dua hari.” Pernyataan yang paling hati-hati adalah …', 'Waktu tunggu turun pada dua hari pengamatan. Tren jangka panjang masih perlu diuji.', ['Perubahan jadwal terbukti mengurangi waktu tunggu secara tetap pada periode berikutnya.', 'Penurunan pada dua hari itu berlaku juga untuk kantor lain yang menerapkan jadwal serupa.', 'Perubahan jadwal merupakan penyebab tunggal penurunan yang terlihat pada data layanan.', 'Penurunan pada dua hari itu berarti waktu tunggu akan terus turun setiap hari berikutnya.'], 'Simpulan harus sesuai cakupan data dan tidak melampaui bukti tentang tren atau sebab.'],
]);

objective('TIU', 'Silogisme', [
  ['Semua arsip rahasia disimpan di ruang terkunci. Tidak ada dokumen di ruang terkunci yang boleh dipinjam. Kesimpulan yang pasti benar adalah …', 'Tidak ada arsip rahasia yang boleh dipinjam', ['Semua dokumen yang tidak boleh dipinjam merupakan arsip rahasia', 'Sebagian arsip rahasia boleh dipinjam', 'Semua dokumen yang boleh dipinjam adalah arsip rahasia', 'Semua dokumen di ruang terkunci adalah arsip rahasia'], 'Arsip rahasia termasuk dokumen di ruang terkunci. Aturan peminjaman berlaku untuk seluruh dokumen di ruangan itu.'],
  ['Sebagian petugas lapangan adalah relawan. Semua relawan mengikuti orientasi. Apa yang pasti benar?', 'Sebagian petugas lapangan mengikuti orientasi', ['Semua petugas lapangan mengikuti orientasi', 'Semua peserta orientasi adalah petugas lapangan', 'Tidak ada petugas lapangan yang mengikuti orientasi', 'Semua relawan adalah petugas lapangan'], 'Petugas lapangan yang juga relawan mengikuti orientasi. Status petugas lain tidak diketahui.'],
  ['Jika server offline, portal menampilkan pemberitahuan. Portal tidak menampilkan pemberitahuan. Apa kesimpulannya?', 'Server tidak offline', ['Server offline', 'Portal sedang menampilkan hasil ujian', 'Pemberitahuan muncul hanya jika server offline', 'Kondisi server tidak dapat disimpulkan'], 'Dengan modus tollens, jika akibat tidak terjadi maka kondisi yang wajib menimbulkan akibat itu juga tidak terjadi.'],
  ['Semua pemeriksa adalah pegawai. Tidak satu pun pegawai diizinkan merangkap sebagai vendor pada proyek ini. Apa yang pasti benar?', 'Tidak satu pun pemeriksa diizinkan merangkap sebagai vendor proyek ini', ['Semua pegawai adalah pemeriksa', 'Sebagian pemeriksa diizinkan menjadi vendor', 'Tidak satu pun vendor mengerjakan proyek ini', 'Sebagian vendor merupakan pemeriksa'], 'Larangan berlaku untuk semua pegawai dan pemeriksa termasuk dalam kelompok pegawai.'],
]);
objective('TIU', 'Penalaran induktif', [
  ['Data antrean Senin hingga Jumat menunjukkan waktu tunggu selalu lebih tinggi antara pukul 08.00 dan 09.00. Perkiraan paling didukung untuk Senin depan jika kondisi serupa adalah …', 'Waktu tunggu cenderung lebih tinggi antara pukul 08.00 dan 09.00', ['Antrean pasti sama panjang setiap hari', 'Semua kantor layanan punya jam sibuk yang sama', 'Waktu tunggu tidak berhubungan dengan jam layanan', 'Durasi antrean pasti meningkat dua kali lipat'], 'Pola pengamatan berulang mendukung perkiraan terbatas pada kondisi serupa.'],
  ['Empat kelompok serupa mencoba alat baru. Tiga kelompok selesai lebih cepat, satu kelompok tidak berubah. Generalisasi yang paling masuk akal adalah …', 'Alat baru cenderung membantu kelompok dalam kondisi pengujian', ['Alat baru selalu mempercepat semua pekerjaan', 'Alat baru selalu membuat pekerjaan lebih lambat', 'Hasil alat baru sama pada semua kelompok', 'Alat baru pasti cocok untuk pekerjaan yang belum diuji'], 'Mayoritas kelompok membaik, tetapi satu hasil tetap membatasi kekuatan generalisasi.'],
  ['Tiga pengiriman terakhir yang terlambat menggunakan rute A saat hujan deras. Pengiriman berikutnya juga memakai rute A saat hujan deras. Penilaian terbaik adalah …', 'Ada alasan untuk mengantisipasi keterlambatan sambil memantau kondisi rute', ['Hujan pasti satu-satunya penyebab keterlambatan', 'Pengiriman berikutnya pasti tiba tepat waktu', 'Semua rute memiliki risiko identik', 'Rute A pasti terlambat pada cuaca cerah'], 'Kondisi yang berulang mendukung perkiraan risiko, tetapi belum menetapkan penyebab tunggal.'],
  ['Survei 80 pengguna loket pagi menunjukkan 60 orang menyukai janji temu. Kesimpulan yang paling didukung adalah …', 'Mayoritas responden loket pagi yang disurvei menyukai janji temu', ['Mayoritas penduduk Indonesia menyukai janji temu', 'Setiap pengguna loket sore menyukai janji temu', 'Separuh responden memilih janji temu', 'Pengguna baru pasti memiliki pilihan yang sama'], 'Sebanyak 60 dari 80 adalah 75%, dan data hanya mencakup responden loket pagi.'],
]);
objective('TIU', 'Analitis', [
  ['Empat presentasi dijadwalkan berurutan. K sebelum L, M tepat setelah K, dan N sebelum K. Presentasi ketiga adalah …', 'M', ['N', 'K', 'L', 'Tidak dapat ditentukan'], 'N harus mendahului K. Karena M langsung setelah K dan L juga setelah K, urutannya N, K, M, L.'],
  ['Ari, Bela, dan Citra masing-masing berjaga pada satu hari dari Senin sampai Rabu. Ari tidak berjaga Senin. Bela berjaga tepat sehari sebelum Citra. Siapa yang berjaga Rabu?', 'Ari', ['Bela', 'Citra', 'Bela atau Citra', 'Tidak dapat ditentukan'], 'Jika Bela Selasa, Citra Rabu, Ari harus Senin. Karena itu Bela Senin, Citra Selasa, dan Ari Rabu.'],
  ['Map P, Q, R, S, dan T berjajar. Q tepat di kiri R. P berada di ujung kiri, dan T tepat di kanan S. Jika Q berada di posisi kedua, map posisi keempat adalah …', 'S', ['P', 'Q', 'R', 'T'], 'Urutan P, Q, R, S, T memenuhi hubungan Q–R dan S–T serta posisi P dan Q.'],
  ['Tim dua orang dipilih dari Ana, Bara, Cici, dan Dodi. Ana harus satu tim dengan Bara jika terpilih. Cici tidak boleh satu tim dengan Dodi. Tim yang dapat dibentuk tanpa Ana adalah …', 'Bara dan Cici', ['Cici dan Dodi', 'Ana dan Bara', 'Ana dan Cici', 'Ana dan Dodi'], 'Bara dapat bekerja dengan Cici saat Ana tidak dipilih. Cici dan Dodi dilarang berpasangan.'],
]);
objective('TIU', 'Berhitung', [
  ['Berapakah hasil 3/4 + 2/5 − 1/10?', '21/20', ['19/20', '23/20', '17/20', '11/10'], 'Penyebut 20 menghasilkan 15/20 + 8/20 − 2/20 = 21/20.'],
  ['Berapakah 15% dari 240 ditambah 12,5% dari 160?', '56', ['48', '52', '58', '60'], '15% dari 240 adalah 36 dan 12,5% dari 160 adalah 20. Jumlahnya 56.'],
  ['Hasil dari 84 ÷ (7 × 2) + 3² adalah …', '15', ['12', '18', '21', '33'], 'Kerjakan kurung dan pangkat. 84 ÷ 14 + 9 menghasilkan 15.'],
  ['Jika 5x − 7 = 3x + 19, berapakah 2x + 1?', '27', ['25', '26', '28', '29'], 'Setelah memindahkan suku, 2x = 26. Ditambah 1, hasilnya 27.'],
]);
objective('TIU', 'Deret angka', [
  ['3, 7, 15, 31, 63, …', '127', ['95', '120', '125', '129'], 'Setiap suku merupakan dua kali suku sebelumnya ditambah satu.'],
  ['4, 10, 9, 15, 14, 20, …', '19', ['16', '21', '24', '26'], 'Pola selisih bergantian +6 dan −1. Setelah 20, kurangi satu.'],
  ['2, 6, 12, 20, 30, …', '42', ['36', '40', '44', '48'], 'Selisihnya 4, 6, 8, dan 10. Selisih berikutnya 12, sehingga hasilnya 42.'],
  ['81, 27, 30, 10, 13, …', '13/3', ['3', '4', '16/3', '26/3'], 'Pola bergantian bagi 3 dan tambah 3. Setelah 13, bagi 3.'],
]);
objective('TIU', 'Perbandingan kuantitatif', [
  ['P = 35% dari 180. Q = 7/8 dari 72. Hubungan yang benar adalah …', 'P = Q', ['P > Q', 'P < Q', 'P = 2Q', 'Data tidak cukup'], 'P = 63 dan Q = 63. Kedua kuantitas sama.'],
  ['x adalah bilangan real dengan 2 < x < 6. Bandingkan P = x² dan Q = 16.', 'Hubungan P dan Q tidak pasti', ['P selalu lebih besar', 'P selalu lebih kecil', 'P selalu sama dengan Q', 'P selalu dua kali Q'], 'Jika x = 3 maka P < Q, jika x = 4 sama, dan jika x = 5 P > Q.'],
  ['P adalah waktu untuk 48 km dengan kecepatan 32 km/jam. Q adalah waktu untuk 60 km dengan kecepatan 50 km/jam. Hubungannya adalah …', 'P > Q', ['P < Q', 'P = Q', 'P = 2Q', 'Data tidak cukup'], 'P = 1,5 jam, sedangkan Q = 1,2 jam.'],
]);
objective('TIU', 'Soal cerita', [
  ['Tiga petugas mendata 72 berkas dalam 4 jam dengan laju setara. Berapa berkas yang didata oleh lima petugas dalam 3 jam?', '90', ['72', '84', '96', '108'], 'Laju satu petugas adalah 72 ÷ 12 = 6 berkas per jam. Lima petugas selama tiga jam mendata 90.'],
  ['Sebuah anggaran turun 20%, kemudian naik 25% dari nilai setelah penurunan. Jika semula Rp8 juta, hasil akhirnya adalah …', 'Rp8 juta', ['Rp6,4 juta', 'Rp7,2 juta', 'Rp8,4 juta', 'Rp10 juta'], 'Rp8 juta × 0,8 × 1,25 = Rp8 juta karena kedua pengali menghasilkan 1.'],
  ['Rata-rata waktu empat pelayanan adalah 18 menit. Jika satu pelayanan tambahan memakan 28 menit, rata-rata lima pelayanan menjadi …', '20 menit', ['18 menit', '19 menit', '21 menit', '22 menit'], 'Total waktu semula 72 menit. Setelah ditambah 28, total 100 dibagi 5.'],
]);
objective('TIU', 'Serial figural', [
  ['Gambar mana yang melanjutkan rangkaian ini?', '↑', ['→', '↓', '←', '↗'], 'Panah berputar 90° searah jarum jam setiap langkah.', ['↑','→','↓','←','?']],
  ['Pilih gambar berikutnya pada rangkaian bentuk ini.', '●●●●●', ['○○○○○', '●●●●', '○○○○○○', '●●●●●●'], 'Jumlah lingkaran bertambah satu dan isian berganti penuh dan kosong.', ['●','○○','●●●','○○○○','?']],
  ['Pola berikut mengubah posisi kotak terisi. Pilih kelanjutannya.', '■□□', ['□■□', '□□■', '■■□', '□□□'], 'Kotak isi bergeser ke kanan satu tempat lalu kembali ke kiri.', ['■□□','□■□','□□■','?']],
]);
objective('TIU', 'Analogi figural', [
  ['Terapkan perubahan pasangan pertama pada gambar ketiga.', '←', ['↑', '→', '↓', '↘'], '↑ menjadi → dengan putaran 90° searah jarum jam. Putaran yang sama mengubah ↓ menjadi ←.', ['↑','→','↓','?']],
  ['Gambar ketiga mengalami perubahan yang sama seperti gambar pertama ke kedua. Apa hasilnya?', '□□■', ['□■□', '■□□', '■■□', '■□■'], 'Susunan dicerminkan kiri-kanan. Kotak isi paling kiri berpindah ke kanan.', ['■□','□■','■□□','?']],
  ['Lengkapi pasangan bentuk yang mengikuti aturan isian yang sama.', '▲○■', ['△●□', '▲●■', '△○□', '■○▲'], 'Setiap bentuk tetap di tempat dan berubah dari kosong menjadi isi atau sebaliknya.', ['○■','●□','△●□','?']],
]);
objective('TIU', 'Penalaran matriks', [
  ['Lengkapi sel kanan bawah. Setiap baris memakai aturan yang sama untuk menghasilkan sel ketiga.', '▲■', ['■▲', '▲▲', '■■', '●▲'], 'Sel ketiga menyambungkan bentuk dari sel pertama lalu sel kedua.', ['●','○','●○','□','△','□△','▲','■','?']],
  ['Lengkapi matriks panah di bawah ini.', '↑', ['→', '↓', '←', '↙'], 'Dari kiri ke kanan, setiap sel berputar 90° searah jarum jam. Baris ketiga dimulai dari ↓.', ['↑','→','↓','→','↓','←','↓','←','?']],
  ['Pilih isian yang tepat untuk sel kanan bawah pada matriks ini.', '■', ['□', '●', '△', '○'], 'Bentuk mengikuti kolom. Isian bergantian penuh dan kosong baik secara horizontal maupun vertikal.', ['●','△','■','○','▲','□','●','△','?']],
]);

function personal(topic, rows) {
  for (const [prompt, explanation, ...ranked] of rows) {
    const choices = ranked.map((option, index) => ({ option, weight: 5 - index }));
    const shift = (sets.length * 2 + Math.floor(sets.length / 5)) % 5;
    if (sets.length % 2) choices.reverse();
    choices.push(...choices.splice(0, shift));
    sets.push({
      section: 'TKP', topic, prompt, explanation,
      options: choices.map(({ option }) => option),
      weights: choices.map(({ weight }) => weight),
    });
  }
}

personal('Pelayanan publik', [
  ['Seorang warga kesulitan mengisi formulir layanan dan antrean mulai bertambah. Apa tindakan Anda?', 'Bantuan yang menjaga privasi dan alur antrean membuat layanan tetap terbuka bagi semua warga.',
    'Tanyakan kesulitannya dan hubungkan dengan meja bantuan tanpa mengubah urutan antrean', 'Bantu mengisi bagian yang membingungkan ketika giliran warga tiba', 'Berikan contoh pengisian dan tawarkan warga kembali setelah formulir lengkap', 'Minta warga membaca petunjuk di tempat sebelum maju kembali ke loket', 'Jadwalkan ulang kedatangan warga agar antrean hari ini tetap lancar'],
  ['Pemohon marah karena estimasi penyelesaian dokumen sudah terlewati. Apa tindakan Anda?', 'Pemohon perlu didengarkan, memperoleh status yang terverifikasi, dan mengetahui kapan mendapat kabar berikutnya.',
    'Dengarkan keluhan, cek status, dan sepakati waktu memberi kabar berikutnya', 'Periksa status permohonan dan jelaskan penyebab keterlambatan yang tercatat', 'Berikan estimasi standar beserta cara membuat pengaduan melalui layanan resmi', 'Minta pemohon kembali sore hari tanpa memeriksa nomor berkasnya', 'Tutup percakapan dan arahkan pemohon untuk menunggu panggilan dari loket'],
  ['Warga yang kurang mendengar datang ke loket. Bagaimana Anda membantu?', 'Menanyakan cara komunikasi yang diinginkan memberi kendali kepada warga dan mengurangi salah paham.',
    'Tanyakan cara komunikasi yang ia pilih, lalu sesuaikan bantuan', 'Tuliskan tahapan layanan dan beri kesempatan membaca sebelum melanjutkan', 'Tunjukkan formulir lalu beri waktu tambahan untuk memahaminya', 'Ulangi instruksi standar dengan suara lebih keras di tempat antrean', 'Sampaikan pertanyaan kepada pendamping dan tunggu jawabannya di dekat warga'],
  ['Sistem antrean gagal saat loket penuh. Apa yang Anda lakukan?', 'Prosedur cadangan, informasi terbuka, dan antrean yang tetap tertib mengurangi dampak gangguan.',
    'Aktifkan antrean cadangan dan sampaikan kabar kepada warga secara berkala', 'Catat urutan kedatangan secara manual dan laporkan gangguan pada petugas terkait', 'Umumkan gangguan dan berikan rujukan ke kanal layanan yang sedang tersedia', 'Tunggu arahan teknis sebelum mengumumkan perubahan proses kepada pengunjung', 'Layani pengunjung yang sudah berdiri paling dekat dengan loket terlebih dahulu'],
  ['Warga datang untuk layanan yang ditangani oleh instansi lain. Apa respons Anda?', 'Rujukan yang terverifikasi membantu warga menghindari kunjungan sia-sia.',
    'Pastikan kebutuhan warga dan beri rujukan beserta syarat resmi', 'Jelaskan pembagian wewenang dan berikan kontak instansi tujuan', 'Sebutkan nama instansi tujuan berdasarkan informasi yang Anda ingat', 'Sarankan mencari instansi yang tepat melalui direktori pelayanan publik', 'Terima berkasnya sementara dan janjikan akan mencarikan instansi penanganan'],
  ['Pemohon ingin melompati antrean karena mengenal kepala unit. Apa tindakan Anda?', 'Pelayanan yang konsisten menjaga keadilan dan tetap memberi informasi kepada pemohon.',
    'Jelaskan antrean dan tawarkan prosedur prioritas resmi bila ia memenuhi syarat', 'Layani sesuai nomor dan jelaskan alasan urutannya kepada pemohon', 'Minta ia mengambil nomor lalu menunggu tanpa membahas permintaan khususnya', 'Tunda keputusan sambil menanyakan pendapat pribadi kepala unit terkait pemohon', 'Panggil pemohon lebih awal untuk menjaga hubungan dengan kepala unit'],
  ['Beberapa pengunjung salah membawa dokumen karena panduan layanan membingungkan. Apa prioritas Anda?', 'Menjelaskan kepada pemohon saat ini dan memperbaiki panduan mencegah masalah yang sama berulang.',
    'Bantu warga memahami syarat lalu ajukan revisi pada bagian panduan yang rancu', 'Bantu pengunjung memahami syarat lalu laporkan kebingungan mereka ke pengelola panduan', 'Bagikan daftar persyaratan resmi dan minta pengunjung menyiapkan dokumen yang kurang', 'Minta pengunjung kembali dengan berkas lengkap setelah membaca panduan dari awal', 'Tekankan bahwa tugas pengunjung memastikan semua persyaratan sebelum mendatangi loket'],
  ['Layanan hanya bisa dilakukan melalui situs, tetapi pemohon tidak memiliki akses internet. Apa respons Anda?', 'Pendampingan lewat jalur resmi menjaga akses dan keamanan informasi pemohon.',
    'Dampingi melalui fasilitas resmi dan biarkan warga mengendalikan data pribadinya', 'Rujuk ke fasilitas internet publik dan jelaskan cara mengisi formulir', 'Berikan alamat situs dan minta warga mencoba dari tempat yang memiliki internet', 'Sarankan menggunakan perangkat pinjaman tanpa membahas perlindungan informasi akun', 'Tawarkan mengisi pengajuan sendiri setelah pemohon mengirim kata sandi kepada Anda'],
]);

personal('Jejaring kerja', [
  ['Proyek Anda memerlukan data dua unit dengan format berbeda. Apa langkah awal Anda?', 'Kesepakatan tentang kebutuhan data, format, dan penanggung jawab mengurangi pekerjaan ulang.',
    'Sepakati data, format, penanggung jawab, dan tenggat dengan kedua unit', 'Bagikan contoh format dan mintalah masukan sebelum permintaan data diteruskan', 'Kumpulkan data dari kedua unit dalam format awal lalu coba gabungkan sendiri', 'Minta kedua unit mengirim semua data yang menurut mereka berguna untuk proyek', 'Pakai format dari unit yang merespons pertama agar pengerjaan tidak tertunda'],
  ['Mitra luar mengusulkan perubahan rencana mendekati tenggat. Apa respons Anda?', 'Penilaian dampak bersama menjaga kepercayaan dan membuat keputusan bisa ditindaklanjuti.',
    'Bahas dampak, sepakati perubahan yang bisa dilakukan, lalu catat hasilnya', 'Tanyakan prioritas mitra dan tawarkan bagian rencana yang paling mudah diubah', 'Terima usulan untuk ditinjau dan kabari mitra jika masih ada cukup waktu', 'Tolak usulan berdasarkan kedekatannya dengan tenggat tanpa menanyakan alasannya', 'Setujui seluruh perubahan agar hubungan kerja sama dengan mitra tetap berjalan'],
  ['Dua unit saling menunggu persetujuan sehingga pekerjaan tertahan. Anda akan …', 'Memperjelas alur keputusan bersama dapat memutus siklus saling menunggu.',
    'Ajak kedua unit menetapkan pemilik keputusan yang tertahan dan batas waktunya', 'Usulkan alur persetujuan tertulis dan minta kedua unit meninjau pembagian tanggung jawab', 'Hubungi salah satu unit untuk menanyakan tahap pekerjaan yang masih menunggu keputusan', 'Lanjutkan tugas lain sambil menunggu salah satu unit memulai koordinasi', 'Laporkan keterlambatan di grup besar sebelum berbicara dengan kedua pihak terkait'],
  ['Rekan eksternal sering terlambat mengirim laporan kerja sama. Sikap Anda adalah …', 'Menelusuri penyebab bersama dan menyepakati tindak lanjut menjaga hubungan serta komitmen kerja.',
    'Bahas hambatannya, lalu sepakati tenggat dan cara memantau kemajuan', 'Ingatkan mitra secara pribadi dan tanyakan apakah ada bantuan yang dibutuhkan', 'Jadwalkan pengingat umum sebelum setiap tenggat laporan berikutnya', 'Usulkan mengganti mitra segera tanpa memeriksa komitmen dalam kesepakatan', 'Gunakan laporan terakhir untuk mengisi periode berikutnya tanpa menandai perbedaannya'],
  ['Ada perbedaan istilah teknis antara organisasi yang berkolaborasi. Apa yang Anda lakukan?', 'Definisi yang disepakati mencegah tafsir berbeda dan memudahkan kerja lintas organisasi.',
    'Minta contoh dari tiap pihak lalu susun definisi yang disepakati bersama', 'Bagikan daftar istilah dari unit Anda dan beri kesempatan mitra mengirim catatan', 'Uraikan arti istilah dalam rapat berikutnya berdasarkan pemakaian oleh unit Anda', 'Minta semua pihak mengikuti istilah yang dipakai unit pengusul program', 'Biarkan tiap pihak menggunakan istilahnya hingga ada kendala pada dokumen kerja'],
  ['Anda akan menyerahkan koordinasi dengan mitra kepada rekan baru. Apa yang dilakukan?', 'Serah terima yang didokumentasikan dan pengenalan langsung menjaga kesinambungan hubungan.',
    'Berikan catatan komitmen dan perkenalkan penerus kepada mitra', 'Bagikan daftar kontak mitra dan jelaskan pekerjaan yang masih perlu dilanjutkan', 'Teruskan percakapan surel terakhir untuk dibaca rekan sebelum mengambil alih', 'Berikan nama mitra sebagai titik awal dan serahkan pencarian informasi pada rekan', 'Akhiri komunikasi Anda dan tunggu mitra menghubungi tim jika memerlukan bantuan'],
  ['Mitra memberi masukan yang bertentangan dengan usulan tim Anda. Respons terbaik adalah …', 'Menggali tujuan bersama memungkinkan evaluasi usulan berdasarkan dampak, bukan asalnya.',
    'Klarifikasi kepentingan mitra, nilai opsi terhadap tujuan, lalu sepakati tindak lanjut', 'Minta mitra menuliskan alasannya untuk dibahas pada pertemuan internal', 'Catat masukan mitra dalam notulen dan lanjutkan ke agenda rapat berikutnya', 'Gunakan rancangan tim Anda demi konsistensi tanpa menilai kembali data pendukung', 'Bagikan masukan itu ke grup tim dengan penilaian negatif terhadap cara kerja mitra'],
  ['Instansi lain menawarkan sumber daya untuk kegiatan bersama. Apa respons Anda?', 'Memastikan kewenangan dan peran terlebih dahulu menjaga kemitraan dapat dijalankan secara akuntabel.',
    'Periksa kebutuhan dan kewenangan sebelum menyepakati pembagian peran secara akuntabel', 'Minta rincian sumber daya dan syarat pemakaiannya untuk ditinjau dalam rapat tim', 'Teruskan tawaran itu kepada pimpinan tanpa terlebih dulu mengulas kesesuaiannya', 'Terima bantuan secepatnya dan biarkan rincian pertanggungjawaban diputuskan kemudian', 'Janjikan manfaat pribadi kepada penghubung mitra agar tawarannya segera direalisasikan'],
]);

personal('Sosial budaya', [
  ['Waktu kegiatan beririsan dengan perayaan keagamaan sebagian peserta. Apa tindakan Anda?', 'Konsultasi yang menghargai kebutuhan tiap pihak meningkatkan partisipasi secara adil.',
    'Tanyakan hambatannya dan sepakati jadwal atau cara hadir yang sesuai', 'Tawarkan sesi pengganti yang menyediakan materi dan kesempatan bertanya yang sama', 'Bagikan rekaman kepada peserta yang tidak dapat datang pada jadwal yang ditetapkan', 'Ikuti jadwal yang sudah disusun tanpa menanyakan dampaknya kepada peserta terdampak', 'Tolak permintaan penyesuaian karena agenda kegiatan telah ditetapkan oleh panitia'],
  ['Percakapan tim mulai memakai stereotip tentang warga dari daerah tertentu. Anda akan …', 'Menghentikan stereotip secara langsung dan mengembalikan diskusi ke fakta menjaga martabat warga.',
    'Tanggapi komentar dengan tenang dan arahkan diskusi kembali pada fakta', 'Sampaikan kepada rekan secara pribadi setelah rapat mengapa komentarnya merugikan', 'Alihkan pembicaraan ke agenda berikutnya agar rapat dapat berlanjut', 'Diam selama komentar dianggap candaan oleh sebagian besar peserta rapat', 'Tambahkan pengalaman pribadi untuk menguatkan generalisasi tentang warga daerah tersebut'],
  ['Dalam rapat, seorang anggota baru ragu berbicara karena kebiasaan diskusi berbeda. Apa yang Anda lakukan?', 'Memberi beberapa cara untuk berkontribusi membantu partisipasi tanpa memaksa orang tampil.',
    'Tawarkan giliran bicara dan buka opsi masukan tertulis bagi semua peserta', 'Undang anggota baru berbicara secara pribadi setelah rapat selesai', 'Kirim notulen agar anggota punya waktu menyiapkan tanggapan tertulis', 'Biarkan ia mengikuti kebiasaan tim sebelum meminta tanggapannya secara langsung', 'Kurangi undangan rapat untuknya karena ia belum menyampaikan pendapat apa pun'],
  ['Program warga dijalankan di daerah dengan adat yang belum Anda pahami. Apa yang Anda lakukan?', 'Dialog dengan kelompok setempat membantu menyesuaikan program sambil menjaga tujuan layanan.',
    'Temui perwakilan dari berbagai kelompok warga untuk menyepakati cara pelaksanaan yang sesuai aturan', 'Pelajari kebiasaan setempat lalu minta masukan dari penyelenggara yang tinggal di daerah itu', 'Baca ringkasan adat sebagai bahan persiapan sebelum bertemu warga setempat', 'Gunakan rencana pelaksanaan wilayah sebelumnya untuk menjaga standar program', 'Kesampingkan praktik yang belum dikenal sampai warga dapat membuktikan manfaatnya'],
  ['Bahan sosialisasi sulit dipahami oleh sebagian warga karena perbedaan bahasa. Apa tindakan Anda?', 'Bahasa sederhana, bantuan lokal, dan uji pemahaman membuat informasi bisa dipakai lebih banyak warga.',
    'Buat bahan sederhana bersama warga setempat dan uji apakah pesannya dipahami', 'Siapkan versi dalam bahasa yang dipakai warga dan periksa hasil terjemahannya', 'Jelaskan istilah yang sulit secara langsung ketika menjalankan kegiatan sosialisasi', 'Bagikan panduan yang tersedia lalu minta warga saling membantu menerjemahkan', 'Utamakan mengundang perwakilan yang sudah memahami bahasa dalam bahan sosialisasi'],
  ['Aturan penggunaan ruang bersama dianggap merugikan kelompok kecil. Apa tindakan Anda?', 'Mendengar pihak terdampak dan menilai akses dengan kriteria terbuka membantu memperbaiki aturan secara adil.',
    'Dengar pihak terdampak, lalu tinjau aturan memakai kriteria akses bersama', 'Kumpulkan masukan tertulis untuk dibawa ke rapat pengelola ruang', 'Jelaskan prosedur keberatan agar pihak yang terdampak tahu cara mengajukannya', 'Pertahankan jadwal lama karena sudah menjadi kebiasaan pengguna fasilitas', 'Dahulukan tanggapan kelompok terbesar sebelum meninjau keluhan kelompok kecil'],
  ['Anda memimpin tim dengan kebiasaan komunikasi berbeda. Apa cara menyusun tata kerja?', 'Kesepakatan tim membuat perbedaan kebiasaan lebih mudah dikelola saat bekerja bersama.',
    'Sepakati cara meminta klarifikasi dan menyampaikan keberatan dalam tim', 'Ajukan aturan komunikasi singkat dan persilakan tim memberi masukan', 'Gunakan kebiasaan dari unit Anda dan jelaskan aturannya kepada anggota baru', 'Pakai cara komunikasi kelompok yang paling sering mengambil keputusan sehari-hari', 'Biarkan kebiasaan komunikasi terbentuk lewat konflik yang mungkin muncul kemudian'],
  ['Warga berbeda pendapat tentang penyelenggaraan pentas budaya desa. Apa langkah awal Anda?', 'Forum yang memberi ruang bagi semua kelompok membantu memahami kebutuhan dan menyepakati batas yang adil.',
    'Undang wakil beragam dan fasilitasi pembahasan memakai kriteria yang terbuka', 'Temui kelompok yang berbeda pendapat dan kumpulkan usulan penyelenggaraan', 'Gunakan formulir agar warga dapat menyampaikan pendapat masing-masing', 'Pilih usulan dari kelompok dengan dukungan terbesar tanpa membahas dampaknya', 'Tolak rencana dari kelompok yang paling kritis agar ketegangan tidak berlanjut'],
]);

personal('Adaptasi TIK', [
  ['Unit beralih ke sistem arsip digital. Sebagian rekan belum terbiasa. Apa tindakan Anda?', 'Latihan memakai data contoh dan bantuan bertahap mempercepat adaptasi tanpa membahayakan arsip.',
    'Latih rekan memakai data contoh dan dampingi selama peralihan sistem arsip', 'Adakan praktik singkat bagi petugas dan bagikan panduan resmi sistem arsip', 'Kirim tautan panduan lalu siapkan jawaban ketika ada rekan yang bertanya', 'Arahkan rekan mencoba sistem lewat tugas nyata tanpa waktu latihan terlebih dahulu', 'Simpan arsip unit pada perangkat pribadi agar alur kerja lama tetap bisa dipakai'],
  ['Anda menerima tautan yang menyerupai portal internal dan meminta kata sandi. Apa langkah Anda?', 'Verifikasi lewat kanal resmi dan pelaporan mencegah risiko tanpa menyebarkan tautan mencurigakan.',
    'Hindari tautan, cek pengirim lewat kanal resmi, dan laporkan pesan itu', 'Tutup pesan dan gunakan fitur pelaporan untuk menandainya sebagai mencurigakan', 'Abaikan pesan karena alamat pengirimnya tidak tercantum dalam kontak resmi', 'Teruskan pesan ke grup kerja untuk meminta orang lain mencoba membuka tautan', 'Masukkan kata sandi sementara agar bisa menguji apakah portal menerima login'],
  ['Sebuah aplikasi baru bisa mempercepat rangkuman, tetapi dokumen sumber mengandung data warga. Apa respons Anda?', 'Pemanfaatan TIK harus menjaga data pribadi dan memastikan penggunaan alat telah diizinkan.',
    'Periksa kebijakan dan pakai alat resmi dengan data warga seminimal mungkin', 'Uji pada data contoh dan minta persetujuan sebelum memproses dokumen warga', 'Gunakan prosedur yang sudah ada selama panduan pemakaian alat belum diterbitkan', 'Unggah potongan dokumen asli terlebih dulu tanpa meninjau apakah tindakan itu diizinkan', 'Kirim dokumen lengkap ke aplikasi agar hasil rangkumannya dapat dibandingkan'],
  ['Angka pada dasbor otomatis berbeda dengan rekap sumber. Apa yang Anda lakukan?', 'Memeriksa definisi, periode, dan proses pembaruan membantu menemukan sumber selisih.',
    'Telusuri selisih, koordinasikan koreksi, dan jelaskan status angka', 'Hubungi pemilik dasbor dan tunda publikasi sampai mendapat penjelasan awal', 'Gunakan data dari rekap dengan catatan angka dasbor sedang diperiksa', 'Hitung nilai rata-rata dari dua sumber sebagai jalan tengah sementara', 'Sesuaikan isi rekap agar cocok dengan angka yang dilihat pengguna dasbor'],
  ['Penanggung jawab meminta akses berbagi kepada banyak pihak untuk dokumen internal. Langkah Anda?', 'Hak akses sesuai kebutuhan mencegah distribusi di luar tujuan dan tetap memungkinkan kolaborasi.',
    'Pastikan penerimanya dan buka akses seperlunya melalui sistem resmi', 'Batasi akses sementara sambil memastikan siapa yang memerlukan dokumen', 'Bagikan salinan yang sudah diperiksa untuk menghilangkan informasi sensitif', 'Buka akses untuk seluruh organisasi agar penerima tidak menunggu izin', 'Gunakan tautan publik supaya setiap penerima dapat membuka dokumen sendiri'],
  ['Aplikasi layanan baru memiliki kegagalan pada ponsel lama. Apa prioritas Anda?', 'Pelaporan yang bisa direproduksi dan jalur layanan cadangan menjaga akses sambil masalah diperbaiki.',
    'Catat kegagalan, laporkan, dan sediakan jalur lain bagi warga terdampak', 'Kumpulkan bukti dan arahkan pengguna yang terdampak ke kanal layanan lain', 'Sarankan mencoba peramban lain dan beri petunjuk cara menjalankannya', 'Anjurkan pengguna mengganti perangkat agar dapat mengikuti layanan versi terbaru', 'Keluarkan keluhan dari ringkasan supaya angka peluncuran mencerminkan pengguna yang berhasil'],
  ['Tim memakai lembar kerja digital yang sering memunculkan versi saling bertentangan. Apa respons Anda?', 'Satu dokumen resmi dengan peran edit dan riwayat versi membantu tim menjaga sumber data yang konsisten.',
    'Tetapkan satu dokumen resmi, atur hak edit, dan gunakan riwayat versi', 'Tunjuk pemilik dokumen untuk menggabungkan perubahan dan membagikan tautan rujukan', 'Sepakati pola nama berkas agar versi lebih mudah dikenali sebelum digabung', 'Gunakan berkas paling baru berdasarkan waktu unggah tanpa memeriksa isi versi lain', 'Hapus riwayat perubahan supaya tim berfokus pada satu versi yang sedang terbuka'],
]);

personal('Profesionalisme', [
  ['Tugas mendesak melebihi kapasitas Anda minggu ini. Apa yang Anda lakukan?', 'Menyampaikan kapasitas dan mengusulkan prioritas memungkinkan kualitas dan tenggat dikelola bersama.',
    'Jelaskan kapasitas dan risikonya, lalu sepakati prioritas serta pembagian tugas', 'Susun daftar menurut tenggat dan sampaikan risiko keterlambatan kepada atasan', 'Minta perpanjangan untuk tugas yang paling banyak menyita waktu', 'Terima semua tenggat sambil berharap ada pekerjaan yang selesai lebih cepat', 'Alihkan beberapa tugas kepada rekan sebelum membahas kapasitasnya dengan mereka'],
  ['Anda salah mengirim draf laporan internal kepada penerima berwenang yang membutuhkan versi final. Apa tindakan Anda?', 'Koreksi yang cepat dan dapat ditelusuri mencegah penerima memakai dokumen yang salah.',
    'Beri tahu penerima, kirim versi final, dan pastikan draf tidak dipakai', 'Kirim versi final kepada penerima dengan catatan singkat tentang draf sebelumnya', 'Beri tahu bahwa dokumen yang diterima masih berupa draf dan akan diganti', 'Kirim dokumen baru dengan nama yang sama tanpa membedakan isi versinya', 'Tunggu penerima mengenali versi yang salah sebelum meluruskan pengiriman'],
  ['Hasil kerja perlu dikirim segera, tetapi beberapa data belum diperiksa. Apa pilihan Anda?', 'Memisahkan temuan terverifikasi dan data sementara menjaga kegunaan serta akurasi informasi.',
    'Kirim bagian terverifikasi, tandai sisanya, dan janjikan waktu pembaruan', 'Minta tambahan waktu untuk memastikan angka yang paling berpengaruh', 'Laporkan kemajuan saja dan tunggu semua pemeriksaan sebelum mengirim hasil lengkap', 'Kirim laporan sesuai tenggat tanpa membedakan data yang sudah diperiksa', 'Gunakan angka perkiraan untuk melengkapi bagian yang belum dapat dikonfirmasi'],
  ['Rekan memberi kritik bahwa panduan kerja sulit diterapkan. Respons Anda?', 'Contoh konkret dan uji revisi mengubah kritik menjadi perbaikan yang bisa dinilai.',
    'Minta contoh hambatannya dan uji perubahan panduan dengan pengguna', 'Diskusikan kesulitan rekan dan perbaiki bagian panduan yang dinilai paling membingungkan', 'Simpan catatan kritik sebagai masukan untuk pertemuan evaluasi mendatang', 'Lanjutkan pemakaian panduan karena prosedur pengesahannya sudah selesai', 'Simpulkan bahwa keberatan muncul dari ketidaksukaan rekan terhadap Anda'],
  ['Pimpinan memberi tugas yang belum pernah Anda kerjakan. Apa langkah terbaik?', 'Belajar dari pedoman dan berkonsultasi pada titik yang tepat menjaga mutu pekerjaan baru.',
    'Klarifikasi hasil, pelajari prosedur, dan sepakati tinjauan bersama rekan berpengalaman', 'Baca prosedur dan tanyakan langkah yang belum dipahami saat menemui hambatan', 'Minta contoh keluaran untuk memahami format yang diharapkan', 'Mulai mengerjakan dengan asumsi sendiri agar tugas terlihat berjalan mandiri', 'Minta pengalihan tugas karena bidang tersebut belum pernah Anda tangani sebelumnya'],
  ['Kesalahan pada proses tim berulang menjelang serah terima produk. Apa langkah Anda?', 'Menangani penyebab proses dan menetapkan pemeriksaan membantu mencegah pengulangan.',
    'Telusuri pola serta sebab kesalahan, lalu uji pemeriksaan sebelum serah terima', 'Periksa alur serah terima dan ajukan daftar yang harus diperiksa petugas', 'Perbaiki kekeliruan terakhir dan kabarkan perubahan kepada koordinator', 'Ingatkan tim agar lebih teliti pada tahap akhir tanpa mengubah proses', 'Hilangkan catatan kesalahan sebelumnya dari rekap hasil kerja tim'],
  ['Petugas baru menanyakan prosedur pada saat Anda sedang menyelesaikan pekerjaan penting. Apa tindakan Anda?', 'Bantuan yang terjadwal menjaga kebutuhan belajar sekaligus komitmen atas pekerjaan sendiri.',
    'Berikan rujukan resmi dan jadwalkan waktu meninjau pertanyaan yang tersisa', 'Tawarkan mendampingi petugas setelah pekerjaan mendesak Anda selesai', 'Hubungkan petugas yang bertanya dengan rekan yang memahami prosedur tersebut', 'Sampaikan jawaban yang Anda ingat saat itu meski belum memeriksa pedoman', 'Minta petugas mencoba sendiri terlebih dahulu tanpa arahan tentang prosedur yang tepat'],
]);

personal('Anti radikalisme', [
  ['Pesan di grup kerja mengajak memaksa warga mengikuti suatu pandangan. Apa respons Anda?', 'Penolakan terhadap pemaksaan dan jalur penanganan resmi membantu menjaga ruang kerja yang aman.',
    'Tolak pemaksaan dan laporkan melalui kanal resmi bila isi pesan mengancam', 'Ingatkan aturan grup dan minta pengelola meninjau isi pesan tersebut', 'Tanyakan maksud pengirim secara pribadi tanpa meneruskan pesan ke orang lain', 'Biarkan pesan tetap ada karena percakapan berlangsung di luar jam kerja', 'Teruskan ajakan tersebut ke grup lain untuk mengetahui seberapa besar dukungannya'],
  ['Dalam kegiatan publik, peserta menyampaikan pandangan berbeda secara damai. Sebagian panitia ingin langsung mengeluarkannya. Apa tindakan Anda?', 'Perbedaan pendapat yang damai dapat ditangani melalui aturan diskusi yang adil.',
    'Jaga dialog sesuai aturan dan bertindak jika muncul intimidasi atau ancaman', 'Minta moderator menjelaskan kembali batas diskusi yang berlaku bagi semua peserta', 'Tawarkan pembahasan setelah sesi agar percakapan utama tetap sesuai jadwal', 'Minta peserta meninggalkan forum karena pandangannya berbeda dengan mayoritas', 'Bagikan identitas peserta agar pihak lain memberi tekanan untuk mengubah pandangannya'],
  ['Rekan menerima ancaman setelah menolak ajakan kekerasan. Apa langkah Anda?', 'Mengutamakan keselamatan dan jalur resmi memungkinkan pertolongan tanpa menyebarluaskan ancaman.',
    'Amankan rekan, simpan bukti ancaman, dan hubungi pihak yang berwenang', 'Dampingi rekan menyampaikan laporan kepada atasan atau pengelola keamanan', 'Dengarkan kekhawatirannya dan berikan informasi tentang kanal yang bisa dihubungi', 'Sarankan rekan menemui pengirim ancaman sendiri untuk membicarakan masalahnya', 'Kirim pesan balasan yang mengancam pengirim agar berhenti menghubungi rekan'],
  ['Unggahan anonim mengklaim sebuah kelompok mendukung kekerasan tanpa menyertakan bukti. Tindakan Anda?', 'Verifikasi dan penanganan kanal yang tepat menghindari stigma terhadap kelompok.',
    'Tahan penyebaran, cek sumber tepercaya, dan laporkan bila unggahan menghasut', 'Gunakan fasilitas pelaporan agar moderator meninjau unggahan tanpa menambah jangkauannya', 'Abaikan konten dan ingatkan rekan agar lebih teliti membaca informasi anonim', 'Ulangi klaim dengan keterangan bahwa kepastiannya masih perlu diperiksa', 'Bagikan unggahan sebagai informasi faktual tentang kegiatan kelompok yang dituduh'],
  ['Diskusi warga mengenai isu sensitif mulai panas dan ada peserta yang mengintimidasi orang lain. Apa yang Anda lakukan?', 'Menghentikan intimidasi dan memberi setiap peserta perlindungan membuat dialog lebih aman.',
    'Hentikan intimidasi, lindungi peserta terdampak, dan pastikan forum aman sebelum dilanjutkan', 'Jeda diskusi dan minta moderator menegakkan aturan terhadap peserta yang mengintimidasi', 'Usulkan penundaan pembahasan sampai suasana di ruang pertemuan lebih tenang', 'Lanjutkan agenda dan hindari membahas intimidasi yang sudah terjadi', 'Berikan kesempatan peserta terdampak menekan balik pihak yang mengintimidasinya'],
  ['Pelatihan internal membahas cara menghadapi konten kekerasan. Apa masukan Anda?', 'Pelatihan yang berfokus pada perilaku serta jalur bantuan lebih adil daripada menilai identitas.',
    'Gunakan contoh perilaku yang dapat diamati serta latihan verifikasi dan pelaporan', 'Minta penyelenggara membagikan panduan resmi dan contoh respons yang proporsional', 'Bagikan pedoman tertulis kepada tim setelah kegiatan pelatihan selesai', 'Tambahkan profil latar belakang yang perlu dicurigai tanpa menyertakan bukti perilaku', 'Perlihatkan konten kekerasan berulang tanpa menjelaskan tujuan setiap contoh'],
  ['Seorang rekan ingin melaporkan orang lain semata-mata karena memiliki keyakinan berbeda. Apa respons Anda?', 'Penanganan perlu mengacu pada fakta tentang perilaku yang relevan dan tetap menghormati kebebasan keyakinan.',
    'Periksa faktanya dan gunakan kanal resmi jika memang ada perilaku yang berisiko', 'Ajak rekan membaca pedoman pelaporan sebelum memutuskan apakah akan bertindak', 'Rujuk rekan untuk menanyakan kriteria pelaporan langsung kepada atasannya', 'Setujui pengaduan berdasarkan penjelasan rekan tanpa menanyakan bukti perilaku', 'Sebarkan identitas pihak yang dicurigai agar orang lain dapat membantu mencari dukungan'],
]);

export const questionBankVersion = 2;
export const packageIds = [1, 2, 3, 4, 5];

const revisedFirstPackage = sets.map((legacy, index) => {
  const revision = revisions[index + 1];
  return revision ? {
    ...legacy,
    ...revision,
    weights: legacy.section === 'TKP' ? [5, 4, 3, 2, 1] : [5, 0, 0, 0, 0],
  } : legacy;
});

// Keep seeds and source order stable so saved answer indices keep their meaning.
function shuffleOptions(source, seed) {
  return source.map(question => {
    const positions = [0, 1, 2, 3, 4];
    for (let last = positions.length - 1; last > 0; last--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const other = Math.floor(seed / 2 ** 32 * (last + 1));
      [positions[last], positions[other]] = [positions[other], positions[last]];
    }
    return {
      ...question,
      options: positions.map(position => question.options[position]),
      weights: positions.map(position => question.weights[position]),
    };
  });
}

export const questions = shuffleOptions(revisedFirstPackage, 6742026);

const packages = new Map([[1, questions]]);
const banks = { TWK: twkPacks, TIU: tiuPacks, TKP: tkpPacks };
for (const id of packageIds.slice(1)) {
  const source = Object.entries(banks).flatMap(([section, bank]) =>
    bank[id].map(([topic, prompt, options, explanation, figure]) => ({
      section, topic, prompt, options, explanation, figure,
      weights: section === 'TKP' ? [5, 4, 3, 2, 1] : [5, 0, 0, 0, 0],
    })),
  );
  packages.set(id, shuffleOptions(source, 6742046 + id));
}

export function questionBankFor(version, packageId = 1) {
  return version === questionBankVersion ? packages.get(packageId) : sets;
}
