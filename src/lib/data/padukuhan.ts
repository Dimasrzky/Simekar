export type Potensi = {
  kategori: "makanan" | "kebudayaan" | "destinasi";
  nama: string;
  deskripsi?: string;
};

export type TabelProfil = {
  kolom: string[];
  baris: (string | number)[][];
};

export type ProfilDusun = {
  judul: string;
  isi?: string;
  gambar?: string;
  tabel?: TabelProfil;
  isiSetelahTabel?: string;
  tabel2?: TabelProfil;
  isiSetelahTabel2?: string;
};

export type FotoDokumentasi = {
  src: string;
  keterangan: string;
};

export type Padukuhan = {
  slug: string;
  nama: string;
  luasWilayah: number;
  jumlahKk: number;
  jumlahRt: number;
  jumlahRw: number;
  videoUrl?: string;
  deskripsi?: string;
  mapsEmbedUrl?: string;
  dokumentasi?: FotoDokumentasi[];
  potensi: Potensi[];
  profil: ProfilDusun[];
};

const JUDUL_PROFIL_DUSUN = [
  "Potensi Umum",
  "Sejarah Dusun",
  "Seni dan Budaya",
  "Sumber Daya Alam (SDA)",
  "Sumber Daya Manusia (SDM)",
  "Kelembagaan",
  "Peta Akses",
  "Peta Desa dan Dusun",
  "Prasarana dan Sarana",
  "Permasalahan yang Dihadapi",
  "Perencanaan Penyelesaian Permasalahan",
  "Rencana Pengembangan",
];

const TEKS_PROFIL_DEFAULT: Record<string, string> = {
  "Potensi Umum":
    "Lorem ipsum 1 dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Sejarah Dusun":
    "Lorem ipsum 2 ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Seni dan Budaya":
    "Lorem ipsum 3 duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Sumber Daya Alam (SDA)":
    "Lorem ipsum 4 excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sumber Daya Manusia (SDM)":
    "Lorem ipsum 5 sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  Kelembagaan:
    "Lorem ipsum 6 totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
  "Prasarana dan Sarana":
    "Lorem ipsum 7 nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  "Permasalahan yang Dihadapi":
    "Lorem ipsum 8 neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
  "Perencanaan Penyelesaian Permasalahan":
    "Lorem ipsum 9 ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
  "Rencana Pengembangan":
    "Lorem ipsum 10 quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
};

function buatProfilDusun(
  teksOverride: Partial<Record<string, string>> = {},
  gambarOverride: Partial<Record<string, string>> = {},
  tabelOverride: Partial<Record<string, TabelProfil>> = {},
  teksSetelahTabelOverride: Partial<Record<string, string>> = {},
  tabel2Override: Partial<Record<string, TabelProfil>> = {},
  teksSetelahTabel2Override: Partial<Record<string, string>> = {},
): ProfilDusun[] {
  return JUDUL_PROFIL_DUSUN.map((judul) => {
    if (judul === "Peta Akses" || judul === "Peta Desa dan Dusun") {
      const teks = teksOverride[judul];
      return { judul, gambar: gambarOverride[judul], isi: teks === "" ? undefined : teks };
    }
    const teks = teksOverride[judul];
    return {
      judul,
      // "" berarti subjudul ini tidak berlaku untuk dusun ini; key yang tidak diisi jatuh ke default
      isi: teks === "" ? undefined : teks ?? TEKS_PROFIL_DEFAULT[judul],
      tabel: tabelOverride[judul],
      isiSetelahTabel: teksSetelahTabelOverride[judul],
      tabel2: tabel2Override[judul],
      isiSetelahTabel2: teksSetelahTabel2Override[judul],
    };
  }).filter((item) => {
    const isPeta = item.judul === "Peta Akses" || item.judul === "Peta Desa dan Dusun";
    // Peta Akses/Peta Desa dan Dusun tampil sebagai placeholder meski belum ada gambar,
    // kecuali di-set eksplisit "" (dianggap memang tidak ada untuk dusun ini)
    if (isPeta) return teksOverride[item.judul] !== "";
    return (
      item.isi ||
      item.gambar ||
      item.tabel ||
      item.isiSetelahTabel ||
      item.tabel2 ||
      item.isiSetelahTabel2
    );
  });
}

//Bali
const PROFIL_BALI: Partial<Record<string, string>> = {
  "Potensi Umum": `Topografi dan Iklim: Dataran tinggi dengan ketinggian 400–430 meter di atas permukaan laut (mdpl) dan termasuk ke dalam zona iklim tropis khas Gunungkidul bagian selatan dengan pola musim kemarau panjang dan musim hujan pendek.
Kondisi Geografis: Kawasan karst berbukit dan kondisi alam berbatu padas.
Jenis dan Kesuburan Tanah: Jenis tanah Mediteran Merah Kuning, terbentuk dari pelapukan batuan kapur keras (limestone), khas untuk wilayah dengan topografi karst pada ketinggian di bawah 400 m. Tingkat kesuburan relatif rendah karena solum tanah tipis dan daya simpan air rendah, sehingga sebagian besar merupakan lahan pertanian tadah hujan.`,
  "Sejarah Dusun": `Padukuhan Bali telah berdiri sejak sebelum era penjajahan, ketika wilayah ini masih menjadi bagian dari Kelurahan Sawah. Padukuhan Bali sendiri diperkirakan mulai berdiri pada kisaran tahun yang sama dengan berdirinya Kelurahan Girisekar, yaitu pada tahun 1916. Asal-usul nama "Bali" bersumber dari cerita turun-temurun yang dituturkan oleh Almarhum Bapak Mangun Sentono, Dukuh pertama Padukuhan Bali yang berdomisili di Blok Nawangan, RT 7. Menurut cerita tersebut, pada masa penjajahan pernah ada penjajah yang mendatangi wilayah ini, namun mereka tidak berani memasukinya. Fenomena yang sama juga dialami oleh setiap orang yang datang ke dukuh, baik dengan maksud mengusik maupun tujuan lainnya, sebab mereka senantiasa berbalik arah dan mengurungkan niat untuk memasuki wilayah padukuhan tanpa alasan yang jelas. Ketidakberanian ini diduga berkaitan dengan beberapa kemungkinan, di antaranya kondisi permukiman yang saat itu masih sepi dan terpencil, tidak adanya potensi wilayah yang menarik untuk dimanfaatkan, atau keberadaan tokoh-tokoh sakti yang secara tidak kasat mata menjaga wilayah tersebut. Dari fenomena keengganan memasuki padukuhan inilah, masyarakat kemudian menyebutnya dengan istilah Jawa "bali" yang berarti "kembali", merujuk pada sikap para pendatang yang selalu berbalik arah sebelum sempat menginjakkan kaki di wilayah padukuhan. Kesan bahwa mereka tidak berani masuk ke dalam padukuhan inilah yang pada akhirnya melekat dan diabadikan sebagai nama wilayah tersebut hingga saat ini.`,
  "Seni dan Budaya": `Padukuhan Bali masih melestarikan tradisi Jawa yang telah diwariskan secara turun-temurun dan tetap kental hingga saat ini, salah satunya adalah Sedekah Gumbreg yang dilaksanakan dua kali dalam setahun. Tradisi ini merupakan upacara adat yang menjadi wujud rasa syukur sekaligus doa keselamatan bagi hewan ternak (rojo koyo) yang telah berjasa membantu para petani dalam kesehariannya. Tujuan utama diselenggarakannya tradisi ini adalah sebagai ungkapan terima kasih kepada Tuhan Yang Maha Esa atas kesehatan dan kelangsungan hidup hewan ternak, seperti sapi, kambing, dan ternak lainnya. Dalam pelaksanaannya, tradisi ini melibatkan penyiapan berbagai sajian sebagai bagian dari rangkaian acara, di antaranya Pulo yang terbuat dari beras dan gula, yang kemudian disebar di sekitar kandang ternak sebagai simbol harapan keselamatan dan kesejahteraan bagi hewan ternak. Selain itu, disiapkan pula jadah, uwi gembili, ketela, ubi jalar, dan kimpul, serta beragam jenis kupat, yaitu kupat lepet, kupat luwar, dan kupat kodok, yang masing-masing memiliki makna simbolis tersendiri dalam tradisi ini.
Di samping Sedekah Gumbreg, masyarakat Padukuhan Bali juga masih melestarikan berbagai kesenian tradisional, seperti Tek-Tek atau Toklik. Kesenian Tek-Tek atau Toklik sendiri merupakan kesenian musik perkusi tradisional Jawa yang menggunakan kentongan bambu sebagai alat musik utamanya. Istilah nama kesenian ini diambil secara onomatope dari tiruan bunyi "thok-klik" atau "tong-klek" yang dihasilkan saat kentongan tersebut dipukul. Kesenian ini biasanya juga diiringi oleh musik, musik yang dipilih bisa berasal dari berbagai zaman atau genre. Kesenian ini lahir dari aktivitas ronda malam (siskamling) warga agar suasana tidak sepi sekaligus menjaga keamanan lingkungan. Saat ini, kesenian Tek-Tek atau Toklik ini berkembang pesat menjadi media hiburan warga, ajang festival tahunan antar-RT, serta salah satu potensi daya tarik wisata budaya. Sementara itu, Padukuhan Bali juga memiliki budaya lain, seperti Gejog Lesung, Bregada Mandala Sara dan seni tari, yang hingga kini terus dijaga sebagai bagian dari identitas budaya setempat.`,
  "Sumber Daya Alam (SDA)": `Padukuhan Bali memiliki potensi sumber daya alam yang cukup beragam, terutama pada sektor pertanian dan peternakan. Sebagian besar masyarakat Padukuhan Bali bermata pencaharian sebagai petani, sehingga kondisi wilayah yang tersedia dimanfaatkan secara optimal untuk kegiatan pertanian. Selain pertanian, sektor peternakan juga menjadi salah satu potensi yang terus berkembang, terutama melalui peternakan kambing dan sapi yang didukung oleh keberadaan kelompok-kelompok ternak sebagai wadah pengembangan sektor ini menjadi salah satu potensi ekonomi masyarakat. Sementara itu, di sektor perikanan, Padukuhan Bali telah menerapkan sistem bioflok untuk budi daya ikan sebagai solusi atas keterbatasan lahan, yang saat ini dijalankan di wilayah RT 5.
Potensi lainnya yang dapat dikembangkan adalah wisata alam serta wisata berbasis sejarah dan budaya. Wisata alam yang dimaksud antara lain Telaga Pakem, sebuah telaga alami yang terbentuk dari kumpulan air hujan maupun aliran air dari dataran yang lebih tinggi. Namun, kondisi telaga ini saat ini mengalami kekeringan total akibat kondisi tanah yang tidak lagi mampu menampung air, sebuah fenomena yang telah berlangsung sejak sekitar 25 hingga 30 tahun lalu tanpa diketahui secara pasti penyebab utamanya. Padahal, pada masa lampau, Telaga Pakem menjadi pusat aktivitas warga Padukuhan Bali, seperti memandikan ternak dan memancing. Di samping itu, Padukuhan Bali juga memiliki beberapa gua atau luweng yang berpotensi dikembangkan sebagai destinasi wisata alam apabila dilakukan eksplorasi lebih lanjut, serta terdapat gagasan pengembangan wisata alam buatan berupa kebun buah alpukat yang berpeluang dijadikan wisata lokal dan dikembangkan secara berkelanjutan.
Selain itu, Padukuhan Bali juga menyimpan beberapa peninggalan sejarah yang menjadi bagian dari potensi wilayah, di antaranya Makam Kyai Condhong Wunud yang terletak di Pemakaman Baros dan diduga merupakan tokoh dari era para wali, serta Makam Kyai Gunaijaya I, II, dan III yang terletak di Pemakaman Sentono, yang merupakan tokoh yang pernah menjabat sebagai Kepala Lurah Kelurahan Sawah pada masanya. Keberadaan berbagai potensi tersebut, baik di sektor pertanian, peternakan, perikanan, wisata, maupun sejarah, dapat dikembangkan secara berkelanjutan dengan tetap memperhatikan kelestarian lingkungan serta melibatkan partisipasi aktif masyarakat dalam proses pengelolaan dan pemanfaatannya.`,
  "Sumber Daya Manusia (SDM)": `Padukuhan Bali memiliki jumlah penduduk sebanyak 758 jiwa yang terdiri dari 214 Kepala Keluarga (KK). Komposisi penduduk terdiri atas berbagai kelompok usia, mulai dari balita, anak-anak, remaja, usia produktif, hingga lanjut usia. Penduduk usia produktif serta sebagian penduduk lanjut usia menjadi potensi tenaga kerja yang turut mendukung berbagai kegiatan ekonomi dan pembangunan di wilayah Padukuhan Bali.
Mata pencaharian penduduk Padukuhan Bali tergolong beragam, meliputi petani, PNS, penyedia jasa, pekerja swasta, TNI/Polri, buruh, pengusaha, serta mata pencaharian lainnya. Kondisi perekonomian masyarakat pada umumnya ditopang oleh kegiatan pertanian, peternakan, dan pekerjaan di berbagai sektor lainnya. Petani menjadi mata pencaharian yang paling banyak ditekuni di Padukuhan Bali, meskipun sebagian besar di antaranya berstatus sebagai petani penggarap, yaitu petani yang mengelola lahan dengan cara menyewa milik orang lain. Pola tanam yang umum diterapkan oleh para petani di Padukuhan Bali adalah penanaman palawija dengan sistem tumpangsari, yang mencakup jagung, singkong, padi, cabai, dan kacang tanah. Dari aspek keagamaan, masyarakat Padukuhan Bali memeluk agama dan menjalankan kepercayaan sesuai dengan keyakinan masing-masing secara rukun dan berdampingan.
Tingkat pendidikan masyarakat Padukuhan Bali juga tergolong beragam, mulai dari jenjang PAUD/TK, SD/MI, SMP/MTs, SMA/SMK/MA, hingga pendidikan tinggi. Keberagaman latar belakang pendidikan dan mata pencaharian tersebut menjadi salah satu potensi sumber daya manusia yang dapat mendukung perkembangan dan pembangunan Padukuhan Bali secara berkelanjutan.`,
  Kelembagaan: `Padukuhan Bali memiliki struktur kelembagaan yang cukup lengkap dan berjenjang. Pada tatanan pemerintahan, kelembagaan dipimpin oleh Dukuh (Sutrisno) yang berkoordinasi dengan Bamuskal (Suratijo) dan Ketua RW (Suhardi), serta membawahi sembilan Ketua RT (RT 1 hingga RT 9) yang mengoordinasikan warga di tingkat lingkungan masing-masing. Struktur pemerintahan ini menganut garis komando dari Dukuh kepada RW dan RT, serta garis koordinasi dengan Bamuskal, LPMP, dan Pokmas, yang keseluruhannya bermuara pada pelayanan bagi warga masyarakat Padukuhan Bali.
Di bidang kelembagaan masyarakat, terdapat Lembaga Pemberdayaan Masyarakat Padukuhan (LPMP) yang diketuai oleh Sumadi, serta organisasi Pemberdayaan dan Kesejahteraan Keluarga (PKK) yang diketuai oleh Susilowati dengan sembilan Ketua Kelompok PKK di tiap RT. Generasi muda diwadahi melalui Karang Taruna yang diketuai oleh Heri Sutanto. Selain itu, terdapat empat kelompok Dasa Wisma, Ikatan Remaja Masjid, serta kelompok pengajian warga yang aktif menyelenggarakan kegiatan keagamaan rutin sebagai bagian dari upaya peningkatan iman dan takwa masyarakat.
Pada aspek pendidikan, Dusun Bali memiliki satu unit lembaga pendidikan formal jenjang PAUD/TK/SD/SMP/SMA serta satu taman bacaan sebagai sarana literasi masyarakat. Kelembagaan di bidang kesehatan diwakili oleh Posyandu yang aktif melayani balita, remaja hingga lansia melalui pemeriksaan kesehatan rutin dan penyuluhan gizi. Sementara itu, kelembagaan ekonomi diwujudkan melalui kelompok tani yang menaungi mayoritas penduduk berprofesi sebagai petani, serta puluhan pelaku UMKM di sektor kuliner, jasa, dan kerajinan yang tergabung dalam jejaring usaha mikro dusun.
Di sisi sosial-budaya, kelembagaan adat dan kesenian tercermin dari keberadaan Sanggar Kesenian/Budaya serta kelompok kesenian tradisional Bregada Mandala Sara, yang secara rutin tampil dalam kegiatan seremonial dan budaya setempat. Keamanan dan ketertiban wilayah dikelola melalui kelompok ronda yang tersebar di sembilan pos ronda, sekaligus berfungsi mengoordinasikan kegiatan jimpitan warga. Terakhir, terdapat pula kelompok pengurus makam Bali yang secara khusus mengelola pemakaman umum dusun, melengkapi keragaman kelembagaan sosial yang menopang kehidupan bermasyarakat di Padukuhan Bali.`,
  "Prasarana dan Sarana": `Padukuhan Bali memiliki berbagai prasarana dan sarana yang mendukung kegiatan sosial, pelayanan masyarakat, pendidikan, kesehatan, keagamaan, serta aktivitas umum masyarakat. Dalam bidang pemerintahan dan kegiatan masyarakat, tersedia 1 balai padukuhan yang dapat digunakan sebagai tempat penyelenggaraan kegiatan dan pertemuan warga. Selain itu, terdapat berbagai fasilitas pendukung aktivitas masyarakat, seperti 1 lapangan olahraga, 1 sanggar kesenian dan budaya, serta 1 balai pertemuan.
Pada bidang kesehatan, Padukuhan Bali memiliki 1 puskesmas dan 1 posyandu sebagai fasilitas pelayanan kesehatan masyarakat. Keberadaan fasilitas tersebut turut mendukung pemenuhan kebutuhan kesehatan warga, termasuk kegiatan pelayanan bagi masyarakat melalui Posyandu Balita, Posyandu Remaja, dan Posyandu Lansia.
Dalam bidang pendidikan, tersedia 1 taman bacaan dan 1 sekolah. Sementara itu, belum terdapat perpustakaan dusun, sanggar belajar, perpustakaan keliling, lembaga belajar luar sekolah, perguruan tinggi, maupun gedung TPA yang tercatat dalam profil padukuhan. Untuk mendukung kegiatan keagamaan, Padukuhan Bali memiliki 4 masjid (Masjid Al-Hikmah, Masjid Al-Amin, Masjid Al-Hadi, dan Masjid Al-Mutaqqin) dan 1 mushola (Mushola Nurrussa'adah). Fasilitas ibadah tersebut menjadi bagian dari sarana keagamaan masyarakat yang sejalan dengan adanya berbagai kegiatan keagamaan seperti kelompok pengajian warga dan Ikatan Remaja Masjid.
Secara umum, prasarana dan sarana yang tersedia di Padukuhan Bali telah mendukung berbagai aktivitas masyarakat, terutama dalam bidang pemerintahan, kesehatan, pendidikan, keagamaan, olahraga, kesenian, dan kegiatan sosial. Keberadaan fasilitas tersebut juga didukung oleh tingginya partisipasi masyarakat dalam kegiatan gotong royong, pembangunan, kegiatan sosial, serta pengelolaan berbagai lembaga kemasyarakatan.`,
  "Permasalahan yang Dihadapi": `Berdasarkan hasil asesmen mendalam bersama Dosen Pembimbing Lapangan (DPL) dan masyarakat, Dusun Bali, Desa Girisekar menghadapi permasalahan yang berkaitan dengan kesiapsiagaan bencana dan keselamatan masyarakat. Hasil observasi di SDN Girisekar menunjukkan bahwa siswa masih memiliki keterbatasan dalam memahami tindakan sebelum, saat, dan setelah bencana, termasuk perlindungan diri serta prosedur evakuasi. Kondisi tersebut menunjukkan perlunya penguatan edukasi kebencanaan melalui metode interaktif dan simulasi agar masyarakat, khususnya anak-anak, memiliki kesiapan yang lebih baik dalam menghadapi situasi darurat. Selain itu, kondisi jalan yang berkelok dan memiliki tanjakan atau turunan, disertai keterbatasan penerangan dan penanda keselamatan pada beberapa titik, juga menjadi perhatian karena dapat meningkatkan risiko kecelakaan, terutama pada malam hari.
Pada aspek sosial-ekonomi, masyarakat Dusun Bali menghadapi tantangan dalam menjaga ketahanan ekonomi keluarga. Dokumen mencatat adanya kasus bunuh diri yang dikaitkan dengan permasalahan finansial, yang menunjukkan bahwa tekanan ekonomi dapat memberikan dampak sosial dan psikologis yang serius. Di sisi lain, permasalahan sosial juga terlihat pada aspek pengasuhan dan kondisi psikologis keluarga. Hasil observasi menunjukkan adanya kebutuhan masyarakat terhadap peningkatan pemahaman mengenai pola asuh dan kondisi psikologis orang tua dalam mendampingi perkembangan anak. Dukungan dari kepala dusun dan RT terhadap pelaksanaan sosialisasi menunjukkan bahwa edukasi mengenai pengasuhan menjadi salah satu kebutuhan masyarakat. Di bidang lingkungan, pengelolaan minyak jelantah juga belum dilakukan secara optimal karena belum terdapat sistem pengumpulan, pemilahan, maupun pengolahan khusus. Padahal, minyak jelantah berpotensi dimanfaatkan menjadi produk bernilai guna seperti lilin, sehingga diperlukan peningkatan pengetahuan dan keterampilan masyarakat agar limbah tersebut dapat dikelola dan dimanfaatkan secara lebih optimal.
Selain keterbatasan dalam pengembangan UMKM, aspek pemasaran dan identitas produk juga masih perlu diperkuat. Salah satu contohnya terlihat pada produk Lempeng Telo Nuzila yang masih menggunakan kemasan sederhana dan belum memiliki identitas visual yang kuat, sementara informasi mengenai nama produk, kontak, dan elemen pendukung lainnya belum tersusun secara optimal. Kondisi tersebut dapat membatasi daya tarik dan pengenalan produk ketika dipasarkan kepada konsumen yang lebih luas. Secara keseluruhan, permasalahan Dusun Bali menunjukkan adanya kebutuhan untuk meningkatkan kesiapsiagaan dan keselamatan masyarakat sekaligus memperkuat ketahanan sosial-ekonomi melalui pengembangan UMKM, peningkatan pemahaman pengasuhan, pengelolaan limbah rumah tangga, serta peningkatan kualitas kemasan produk lokal.`,
  "Perencanaan Penyelesaian Permasalahan": `Upaya penanganan permasalahan kesiapsiagaan bencana di Dusun Bali dilakukan melalui edukasi kebencanaan kepada siswa SDN Girisekar. Kegiatan ini memberikan pemahaman mengenai langkah-langkah yang perlu dilakukan sebelum, saat, dan setelah bencana, termasuk cara melindungi diri serta prosedur evakuasi. Penyampaian materi dilakukan secara interaktif dan dilengkapi dengan praktik atau simulasi agar siswa dapat memahami sekaligus menerapkan tindakan yang tepat ketika menghadapi keadaan darurat. Pengenalan sistem peringatan dini sederhana juga menjadi bagian dari upaya meningkatkan pemahaman siswa terhadap pentingnya informasi peringatan dalam situasi bencana.
Permasalahan keselamatan di jalan ditangani melalui pembuatan dan pemasangan reflektor pada lokasi yang memiliki kondisi jalan berkelok, tanjakan atau turunan, serta keterbatasan penerangan. Reflektor digunakan sebagai penanda visual yang membantu pengguna jalan mengenali kondisi jalur, terutama ketika melintas pada malam hari. Pelaksanaan kegiatan mencakup penentuan titik pemasangan, persiapan bahan, pembuatan, hingga pemasangan reflektor bersama masyarakat. Langkah ini diharapkan dapat meningkatkan visibilitas kondisi jalan dan mendorong pengguna jalan untuk lebih waspada terhadap titik-titik yang memiliki potensi risiko kecelakaan. 
Pada aspek sosial dan lingkungan, upaya penyelesaian diarahkan melalui edukasi yang sesuai dengan kebutuhan masyarakat. Permasalahan pola asuh dan kondisi psikologis orang tua ditindaklanjuti melalui sosialisasi parenting untuk meningkatkan pemahaman orang tua dalam mendampingi perkembangan anak. Kegiatan ini didukung oleh koordinasi dengan kepala dusun dan RT sebagai bentuk penyesuaian program dengan kebutuhan masyarakat. Sementara itu, pengelolaan minyak jelantah diarahkan pada peningkatan pengetahuan dan keterampilan masyarakat dalam memanfaatkan limbah rumah tangga menjadi produk bernilai guna, seperti lilin. Dengan demikian, minyak jelantah yang sebelumnya belum memiliki sistem pengelolaan khusus dapat mulai dipandang sebagai sumber daya yang masih dapat dimanfaatkan.
Penguatan ekonomi lokal dilakukan melalui pendampingan UMKM, terutama pada peningkatan kualitas identitas dan kemasan produk Lempeng Telo Nuzila. Pendampingan diarahkan untuk memperbaiki tampilan kemasan, memperjelas identitas produk, serta menata informasi seperti nama dan kontak agar lebih mudah dikenali oleh konsumen. Perbaikan tersebut diharapkan dapat mendukung pemasaran produk dan meningkatkan daya tariknya ketika menjangkau konsumen yang lebih luas. Secara keseluruhan, program KKN di Dusun Bali diarahkan sebagai langkah pemberdayaan yang memberikan pengetahuan, keterampilan, dan sarana pendukung sesuai dengan permasalahan yang ditemukan, sehingga masyarakat memiliki bekal untuk melanjutkan upaya penanganan dan pengembangan potensi dusun setelah kegiatan KKN berakhir.`,
  "Rencana Pengembangan": `Rencana pengembangan Dusun Bali disusun secara bertahap dengan mempertimbangkan kebutuhan masyarakat, potensi yang telah dimiliki, serta keberlanjutan program yang telah dirintis melalui kegiatan KKN. Pada periode pertama, pengembangan diarahkan pada penguatan dasar program melalui pemetaan kebutuhan, koordinasi dengan masyarakat dan perangkat dusun, serta penyusunan sarana dan materi pendukung. Pada bidang keagamaan, pendampingan TPA untuk anak-anak, ibu-ibu, dan lansia dapat dikembangkan melalui penyusunan materi yang belum diajarkan dan penjadwalan pendampingan agar kegiatan dapat berlangsung secara rutin. Upaya pemakmuran dan perawatan fasilitas masjid juga diarahkan melalui pembagian jadwal kebersihan dan petugas peribadatan. Pada bidang sosial, kebutuhan akses informasi keagamaan dapat ditindaklanjuti melalui perencanaan dan penentuan titik pemasangan plang penanda arah menuju empat masjid. Sementara itu, pada aspek keselamatan, titik-titik jalan yang membutuhkan reflektor dapat dipetakan bersama masyarakat sebagai dasar pengembangan sarana keselamatan jalan.
Pada periode kedua, hasil pemetaan dan perencanaan tersebut diarahkan menuju implementasi dan penguatan kapasitas masyarakat. Pendampingan TPA dilanjutkan secara berkala agar peningkatan kemampuan membaca Al-Qur'an, hafalan, dan pemahaman keagamaan dapat dipertahankan, sedangkan kegiatan pemakmuran masjid diarahkan untuk membangun kebiasaan perawatan dan pembagian peran yang lebih teratur. Plang penanda arah masjid serta reflektor jalan dapat dipasang pada titik yang telah ditentukan dan selanjutnya dievaluasi untuk mengetahui kebutuhan pengembangan berikutnya. Di bidang pendidikan dan kesiapsiagaan, edukasi serta simulasi mitigasi bencana bagi siswa dapat dikembangkan melalui pembelajaran mengenai jenis bencana, perlindungan diri, respons terhadap peringatan, dan prosedur evakuasi. Edukasi literasi keuangan, kebiasaan menabung, serta manajemen waktu bagi siswa juga dapat diterapkan secara interaktif melalui praktik, permainan, kuis, dan kegiatan sederhana yang sesuai dengan usia.
Pengembangan pada periode kedua juga mencakup penguatan lingkungan, keluarga, perlindungan sosial, dan ekonomi masyarakat. Pemanfaatan minyak jelantah dapat dikembangkan dari edukasi menjadi praktik pengolahan, khususnya bagi ibu-ibu PKK, dengan memanfaatkan limbah tersebut sebagai bahan pembuatan lilin. Potensi tanaman lokal juga dapat dikembangkan melalui pelatihan pembuatan spray antinyamuk berbahan dasar daun sereh disertai edukasi mengenai penggunaan, penyimpanan, dan keamanan produk. Pada aspek keluarga, sosialisasi pola asuh dan kesehatan mental orang tua dapat dilanjutkan melalui diskusi, berbagi pengalaman, dan penyebaran media edukasi. Perlindungan kelompok usia muda diperkuat melalui edukasi mengenai pelecehan dan kekerasan seksual, pengenalan batasan diri, serta penyediaan media informasi yang dapat digunakan sebagai pengingat di lingkungan masyarakat. Di sisi digital, masyarakat juga diarahkan untuk meningkatkan kewaspadaan terhadap modus penipuan jual-beli daring dan memahami pentingnya perlindungan data pribadi.
Pada bidang ekonomi, pengembangan UMKM diarahkan tidak hanya pada peningkatan tampilan produk, tetapi juga pada penguatan legalitas dan kapasitas pengelolaan usaha. Pengembangan kemasan Lempeng Telo Nuzila dapat menjadi contoh awal bagi UMKM lain melalui desain yang lebih informatif, memiliki identitas visual, praktis digunakan, serta dapat diterapkan secara konsisten oleh pelaku usaha. Program sosialisasi dan pendampingan Nomor Induk Berusaha (NIB) juga dapat dikembangkan untuk membantu pelaku UMKM memahami manfaat legalitas usaha dan mampu melakukan pendaftaran secara mandiri melalui sistem OSS. Sementara itu, hasil digitalisasi dan visualisasi data profil serta potensi Dusun Bali dapat dikembangkan sebagai basis informasi yang lebih terstruktur melalui pembaruan database, pengolahan data, dan penyajian informasi dalam bentuk tabel, grafik, serta infografis. Dengan tersedianya data yang lebih terorganisasi, pemerintah dusun memiliki dasar yang lebih baik untuk memperbarui informasi dan mendukung perencanaan pembangunan berikutnya.
Pada periode ketiga, seluruh program diarahkan menuju pengembangan lanjutan dan keberlanjutan berbasis masyarakat. Program yang telah dirintis tidak berhenti pada pelaksanaan kegiatan KKN, tetapi diharapkan dapat diteruskan melalui pengelolaan dan evaluasi oleh pihak yang telah terlibat. Pendampingan TPA dan pemakmuran masjid dapat diteruskan oleh pengajar, takmir, dan masyarakat melalui jadwal yang telah disusun; sarana plang masjid dan reflektor dapat dipelihara serta dikembangkan pada titik lain sesuai kebutuhan; dan kegiatan parenting, perlindungan remaja, literasi keuangan, kesiapsiagaan bencana, serta edukasi digital dapat dilanjutkan melalui forum masyarakat dan sekolah. Pemanfaatan minyak jelantah dan tanaman sereh juga berpotensi dikembangkan menjadi kegiatan produktif yang menghasilkan produk bernilai guna, sedangkan pengembangan packaging dan legalitas UMKM dapat diperluas kepada pelaku usaha lainnya. Pada saat yang sama, database profil dusun dapat diperbarui secara berkala sehingga menjadi salah satu dasar perencanaan masyarakat dan pemerintah dusun. Dengan tahapan tersebut, rencana pengembangan Dusun Bali diarahkan pada terbentuknya masyarakat yang mampu melanjutkan program secara mandiri melalui penguatan kapasitas sosial, pendidikan, lingkungan, keselamatan, ekonomi, dan pemanfaatan teknologi sesuai kebutuhan lokal.`,
};

const GAMBAR_BALI: Partial<Record<string, string>> = {
  "Peta Akses": "/image/PetaAksesBali.png",
  "Peta Desa dan Dusun": "/image/PetaDusun&DesaBali.png",
};

const DOKUMENTASI_BALI: FotoDokumentasi[] = [
  { src: "/image/bali/Balai Padukuhan Bali_Bali.jpg", keterangan: "Balai Padukuhan Bali" },
  { src: "/image/bali/Bregada Mandala Sara_Bali.jpeg", keterangan: "Bregada Mandala Sara" },
  { src: "/image/bali/Kesenian Toklik 2_Bali.jpg", keterangan: "Kesenian Toklik" },
  { src: "/image/bali/Masjid Al-Amin_Bali.jpg", keterangan: "Masjid Al-Amin" },
  { src: "/image/bali/Masjid Al-Muttaqin.jpg", keterangan: "Masjid Al-Muttaqin" },
];

//Blimbing
const PROFIL_BLIMBING: Partial<Record<string, string>> = {
  "Potensi Umum": `Padukuhan Blimbing merupakan salah satu dari 9 (sembilan) padukuhan yang berada di wilayah Kelurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta, bersama dengan Padukuhan Waru, Warak, Balik, Krambil, Mendak, Pijenan, dan Jeruken. Luas Kalurahan Girisekar adalah 21,15 km² atau sekitar 2.115 hektar, dan Padukuhan Blimbing merupakan salah satu dari 9 padukuhan/dusun yang ada di wilayah ini.
Padukuhan Blimbing terbagi menjadi 6 (enam) Rukun Tetangga, yaitu RT 01 hingga RT 06, dengan produk unggulan yang berbeda di tiap RT: RT 01 (Menggleng), RT 02 (Donat), RT 03 (Emping, Jamur), RT 04 (Kerupuk Gandum), RT 05 (Meniran, Tape), dan RT 06 (Ubi, namun hanya untuk konsumsi sendiri dan sudah tidak aktif sebagai UMKM).
Jumlah Kepala Keluarga (KK) di Padukuhan Blimbing tercatat sebagai berikut: RT 01 sebanyak 35 KK, RT 02 sebanyak 33 KK, RT 03 sebanyak 22 KK, RT 04 sebanyak 35 KK, RT 05 sebanyak 23 KK, dan RT 06 sebanyak 25 KK, sehingga total keseluruhan berjumlah 173 KK.
Padukuhan Blimbing berada di kawasan perbukitan karst khas Kabupaten Gunungkidul, dengan kondisi jalan yang menanjak-menurun dan berkelok-kelok, menghubungkan permukiman antar-RT. Wilayah ini beriklim tropis dengan dua musim, yaitu musim kemarau dan musim penghujan. Seperti wilayah karst Gunungkidul pada umumnya, Padukuhan Blimbing saat ini sudah tidak rawan kekurangan air bersih pada musim kemarau.
Kondisi geografis Padukuhan Blimbing berupa dataran tinggi/perbukitan. Jenis tanah didominasi tanah kapur/berbatu khas kawasan karst, dengan tingkat kesuburan yang mendukung budidaya tanaman pangan pendukung UMKM olahan, seperti pisang, ubi, jagung, dan kacang-kacangan.`,
  "Sejarah Dusun": `Padukuhan Blimbing merupakan salah satu dari 9 (sembilan) padukuhan yang berada di wilayah Kalurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul. Menurut cerita turun-temurun yang diwariskan secara lisan oleh sesepuh setempat, asal-usul nama Padukuhan Blimbing tidak lepas dari kisah perjalanan Sunan Kalijaga pada masa awal berdirinya Kerajaan Mataram Islam. Konon, Ki Ageng Pemanahan pada masa itu diperintahkan untuk bertapa di Kembang Lampir guna memohon wahyu keraton bagi tanah Mataram. Dalam perjalanannya ke arah selatan, Sunan Kalijaga singgah di wilayah yang kini menjadi Padukuhan Blimbing dan mendirikan sebuah tajuk (gubuk sederhana) untuk bersemedi selama 40 hari. Dari semedi tersebut, beliau menerima sabda bahwa kelak tempat itu akan dijadikan masjid bagi masyarakat sekitar. Karena di dekat lokasi tersebut tumbuh pohon belimbing, warga kemudian menamai wilayah ini Dusun Blimbing. Konon pula, di sebelah selatan lokasi masjid, tongkat yang dibawa Sunan Kalijaga ditancapkan ke tanah dan kemudian menjadi sebuah sumur yang airnya dipercaya tidak pernah surut hingga sekarang.
Masjid yang didirikan pada masa hidup Sunan Kalijaga tersebut, dikenal warga sebagai Masjid Sunan Kalijaga, diperkirakan telah berusia lebih dari 500 tahun dan menjadi salah satu peninggalan bersejarah yang terus dijaga keberadaannya oleh masyarakat Padukuhan Blimbing hingga saat ini. Selama berabad-abad, masjid ini tidak hanya berfungsi sebagai tempat ibadah, tetapi juga menjadi pemersatu warga dan pusat kegiatan sosial-keagamaan, yang keberlangsungannya turut mendapat perhatian dari pihak Keraton.
Sejarah panjang Padukuhan Blimbing juga tidak lepas dari peran mahasiswa KKN. Tercatat, pada KKN Angkatan 76 IAIN yang saat itu dilaksanakan selama 3 bulan, kegiatan mahasiswa turut difokuskan pada pengembangan Masjid Sunan Kalijaga, dengan kehadiran langsung Rektor IAIN yang meninjau lokasi. Momen ini menjadi salah satu catatan sejarah penting yang mempererat hubungan antara Padukuhan Blimbing dengan dunia akademik, hingga berlanjut pada pelaksanaan KKN Universitas Islam Indonesia Angkatan 73 saat ini.
Saat ini, Padukuhan Blimbing dipimpin oleh seorang Dukuh, yaitu Bapak Dwi Wardana, yang bertanggung jawab atas pembinaan ketenteraman dan ketertiban, pemberdayaan masyarakat, serta pelestarian kebudayaan di wilayah kerjanya, sesuai dengan Peraturan Kalurahan Girisekar Nomor 6 Tahun 2020 tentang Susunan Organisasi dan Tata Kerja Pemerintah Kalurahan.`,
  "Seni dan Budaya": `Sebagaimana umumnya wilayah Kabupaten Gunungkidul, masyarakat Padukuhan Blimbing masih melestarikan sejumlah kesenian dan tradisi budaya lokal sebagai bagian dari kehidupan bermasyarakat. Berdasarkan hasil observasi dan penelusuran, kesenian dan tradisi yang berkembang di di Girisekar antara lain: https://desagirisekar.gunungkidulkab.go.id/first/artikel/59
1. Jathilan/Kuda Lumping kesenian tari tradisional bernuansa magis yang biasa ditampilkan pada acara-acara tertentu seperti bersih dusun atau hajatan warga. [Konfirmasi apakah kesenian ini masih aktif di Blimbing
2. Reog isi bila ada kelompok kesenian reog aktif di dusun ini.
3. Tradisi keagamaan, seperti peringatan hari besar Islam (Maulid Nabi Muhammad SAW, Isra Mi'raj, dll.) yang rutin diselenggarakan warga di Masjid/Mushola setempat, menjadi sarana mempererat silaturahmi dan menumbuhkan semangat keagamaan generasi muda.
4. Kerja Bakti yang selalu dilakukan setiap seminggu sekali, tepatnya pada setiap hari minggu.
5. Seni Ukir Kayu
6. Kembang lampir
7. Seni Musik
8. Buka Cupu Panjala 
9. Sedekah Labuh 
10. Gumbregan  
11. Jatilan 
12. Repetisi  Ketoprak 
13. Latihan Krawitan 
14. Moco Patan `,
  "Sumber Daya Alam (SDA)": ` Padukuhan Blimbing berada di kawasan perbukitan karst khas Kabupaten Gunungkidul, dengan potensi sumber daya alam yang menjadi bahan baku utama produk dan makanan sehari-hari khas warga setempat.

A. Kondisi Alam dan  Situs Bersejarah
1. Danau Toet  sumber air alami yang usianya sudah cukup lama dan tidak pernah surut hingga saat ini. Pada tahun 1982, saat kemarau panjang melanda selama sekitar 9 bulan, seluruh warga menggantungkan kebutuhan air bersih mandi, memasak, hingga mencuci pada danau ini. Ketahanan sumber air Danau Toet bahkan menjadikannya andalan pasokan air bagi warga se-Kapanewon Panggang pada masa-masa sulit.
2. Kembang Lampir (juga disebut Kembang Selampir) dinamai dari bunga yang tumbuh di pohon setempat, tempat ini dipercaya masyarakat sebagai lokasi bersemayamnya wahyu keraton Mataram. Hingga kini, sebagian masyarakat masih menjadikan Kembang Lampir sebagai tempat bersemedi bagi mereka yang memiliki hajat tertentu, dengan kepercayaan bahwa jika mampu bertahan semedi selama 40 hari, hajat yang dipanjatkan akan terkabul.
3. Enam sumur peninggalan zaman dahulu yang tersebar di wilayah Blimbing, termasuk sumur yang dipercaya berasal dari tancapan tongkat Sunan Kalijaga di selatan Masjid Sunan Kalijaga, kemudian di beberapa tempat lainnya di Blimbing, seluruhnya masih mengeluarkan air hingga sekarang tanpa pernah surut.
4. Masjid Sunan Kalijaga peninggalan bersejarah berusia lebih dari lima abad yang menjadi ikon spiritual sekaligus warisan budaya Padukuhan Blimbing.

B. Pertanian
	Lahan pertanian warga umumnya ditanami komoditas yang menjadi bahan baku UMKM rumahan maupun konsumsi sehari-hari warga setempat, antara lain:
1. Ketela pohon/singkong
2. Ubi 
3. Pisang
4. Melinjo 
5. Jagung 
6. Kacang
7. Kelapa

C. Perkebunan
Kelapa turut dibudidayakan warga sebagai bagian dari perkebunan pekarangan, mendukung kebutuhan rumah tangga maupun bahan baku olahan pangan.

D. Peternakan
	Sebagian warga memelihara ternak sebagai usaha sampingan, seperti ayam kampung, kambing, sapi yang turut mendukung perekonomian rumah tangga di luar sektor UMKM pangan olahan.`,
  "Sumber Daya Manusia (SDM)": `A. Jumlah Kepala Keluarga (KK)
	Padukuhan Blimbing terdiri dari 6 (enam) RT dengan jumlah total 173 KK, dengan rincian per RT sebagai berikut:`,
  Kelembagaan: `A. Lembaga Pemerintahan Dusun
	Padukuhan Blimbing dipimpin oleh seorang Dukuh, yaitu Bapak Dwi Wardana, yang bertugas membina ketenteraman dan ketertiban, pemberdayaan masyarakat, serta pelestarian kebudayaan di wilayah kerjanya, sesuai Peraturan Kalurahan Girisekar Nomor 6 Tahun 2020 tentang Susunan Organisasi dan Tata Kerja Pemerintah Kalurahan. Dukuh Blimbing membawahi 6 (enam) Rukun Tetangga (RT), yaitu RT 01 sampai dengan RT 06, yang masing-masing dipimpin oleh seorang Ketua RT.

B. Lembaga Kemasyarakatan
	Terdapat beberapa lembaga kemasyarakatan yang aktif menjalankan perannya di Padukuhan Blimbing, yaitu Ibu-Ibu PKK, yang aktif dalam kegiatan pemberdayaan perempuan dan keluarga, termasuk mendukung pengembangan UMKM rumahan warga, serta Karang Taruna, yang menjadi wadah generasi muda dusun dan mitra utama dalam berbagai program pemberdayaan, termasuk program infrastruktur dan dakwah KKN Unit 158.

C. Lembaga Pendidikan
	Padukuhan Blimbing memiliki fasilitas pendidikan yang cukup lengkap, mulai dari jenjang PAUD, TK, SD, hingga SMP, dengan SMP Negeri 2 Panggang sebagai lembaga pendidikan tingkat SMP yang menjadi tujuan bersama anak-anak dari Blimbing maupun dusun-dusun lain di sekitar Girisekar (uraian lengkap pada bagian Pendidikan, SDM).

D. Lembaga Adat dan Keagamaan
	Masjid Sunan Kalijaga menjadi pusat kegiatan keagamaan sekaligus warisan budaya dan spiritual Padukuhan Blimbing, dikelola oleh Takmir Masjid Sunan Kalijaga yang bertanggung jawab atas pengelolaan kegiatan ibadah dan syiar Islam di dusun, termasuk menjadi mitra utama dalam program dakwah KKN Unit 158 (peringatan Maulid Nabi Muhammad SAW dan penyerahan sumbangan inventaris masjid).

E. Kelompok Tani
	Kelompok Tani Padukuhan Blimbing berperan dalam pengelolaan lahan pertanian warga yang menghasilkan komoditas bahan baku UMKM rumahan (ketela pohon, pisang, melinjo, jagung, kacang, dan kelapa), sekaligus menjadi wadah bertukar pengetahuan bertani bagi warga.`,
  "Prasarana dan Sarana": `A. Transportasi
	Akses jalan menuju Blimbing menggunakan Aspal, hanya saja di dalam area dalam Padukuhan Blimbing berupa jalan semen dan pasir 2 jalur dengan kondisi geografis berbukit, menanjak-menurun, dan berkelok-kelok, menghubungkan permukiman antar-RT serta destinasi penting seperti Ruas Jalan Kembang Lampir dan area Masjid Sunan Kalijaga.

B. Komunikasi
	Kondisi sinyal telepon seluler dan akses internet di wilayah Blimbing, seperti umumnya di kawasan Gunungkidul, cukup terjangkau namun bervariasi tergantung kontur perbukitan.

C. Prasarana Irigasi/Sumber Air
	Padukuhan Blimbing memiliki sumber air alami berupa Danau Toet, yang tidak pernah surut sejak puluhan tahun lalu dan pernah menjadi andalan pasokan air bersih se-Kapanewon Panggang saat kemarau panjang tahun 1982. Selain itu, terdapat 6 (enam) sumur peninggalan zaman dahulu yang tersebar di wilayah dusun, termasuk sumur yang dipercaya berasal dari tancapan tongkat Sunan Kalijaga di selatan Masjid Sunan Kalijaga, seluruhnya masih mengeluarkan air hingga sekarang.

D. Sarana Pemerintahan
	Balai Padukuhan/rumah Dukuh menjadi pusat kegiatan administrasi dan pertemuan warga tingkat dusun.

E. Sarana Ibadah
	Masjid Sunan Kalijaga RT 4 menjadi sarana ibadah utama sekaligus situs bersejarah berusia lebih dari lima abad di Padukuhan Blimbing, dikelola oleh Takmir Masjid Sunan Kalijaga dan menjadi pusat kegiatan keagamaan warga, termasuk kegiatan TPA bagi anak-anak. Selain itu terdapat Masjid Al-Ikhlas di RT 5-6, Molodoyo, dan Musholla Al-Ikhlas di RT 1.

F. Sarana Kesehatan
	Padukuhan Blimbing memiliki layanan kesehatan berupa Posyandu yang diselenggarakan secara rutin di Balai Dusun Blimbing pada tanggal 7 dan 14 setiap bulannya, guna mendukung pemantauan kesehatan ibu dan anak (imunisasi, penimbangan balita, serta pemeriksaan kesehatan dasar) bagi warga setempat. Untuk layanan kesehatan yang lebih lengkap, warga Padukuhan Blimbing menjangkau Puskesmas Panggang 2 sebagai fasilitas kesehatan rujukan tingkat kapanewon.

G. Sarana Pendidikan
	Padukuhan Blimbing memiliki fasilitas pendidikan yang cukup lengkap, mulai dari jenjang PAUD, TK, SD, hingga SMP, dengan SMP Negeri 2 Panggang sebagai lembaga pendidikan tingkat SMP yang turut menjadi tujuan bersama anak-anak dari dusun-dusun lain di sekitar Girisekar.

H. Sarana Informasi
	Sebelum program KKN dilaksanakan, Padukuhan Blimbing belum memiliki papan informasi/mading yang layak dan permanen; poster serta pengumuman warga selama ini ditempel di dinding rumah maupun batang pohon, terutama di sekitar seberang SMP Negeri 2 Panggang.
  
I. Peninggalan dan Hibah
1. Gamelan
2. Wayang Kulit
3. Gamelan Jatilan
4. Alat Keroncong`,
  "Permasalahan yang Dihadapi": `Berdasarkan hasil observasi mendalam dan pendampingan Dosen Pembimbing Lapangan, baik melalui program kerja Unit 158 maupun program kerja individu mahasiswa, teridentifikasi tiga kelompok permasalahan utama yang dihadapi masyarakat Padukuhan Blimbing sebagai berikut:

A. Permasalahan yang Melandasi Program Kerja Unit
Bidang Infrastruktur dan Informasi Masyarakat

1. Belum tersedianya plang nama tempat dan penunjuk arah di sepanjang jalan utama maupun jalan menuju destinasi/tempat bersejarah di wilayah padukuhan, sehingga warga pendatang dan tamu kesulitan mengenali lokasi yang dilalui. Hasil survei mengidentifikasi sedikitnya 2 titik di ruas Jalan Kembang Lampir dan 1 titik di area masjid yang membutuhkan plang nama tempat.

2. Poster, pengumuman, dan informasi kegiatan warga selama ini ditempel secara tidak tertib pada dinding rumah warga maupun batang pohon di sepanjang jalan, dengan titik penempelan terkonsentrasi di dekat SMP Negeri 2 Panggang, menimbulkan kesan tidak rapi dan berpotensi merusak fasilitas serta lingkungan sekitar.

3. Belum tersedianya media informasi/mading yang layak dan permanen sebagai sarana penyampaian informasi bersama bagi warga.

Bidang Dakwah Islamiyah dan Pendidikan

1. Kegiatan keagamaan bagi anak-anak setempat masih terbatas pada TPA dan belum bervariasi, sementara momentum peringatan Maulid Nabi Muhammad SAW belum dimanfaatkan sebagai sarana pembinaan keagamaan.

2. Kemampuan membaca Al-Qur'an, adzan, serta bacaan dan gerakan sholat pada sebagian anak masih perlu ditingkatkan, namun belum ada wadah yang mendorong hal tersebut secara terstruktur.

3. Fasilitas penunjang kegiatan mengaji di Masjid Sunan Kalijaga masih terbatas; sebagian Iqro dan Al-Qur'an dalam kondisi rusak dan jumlahnya tidak sebanding dengan jumlah anak yang mengaji secara bersamaan, serta belum tersedia meja mengaji yang memadai.

B. Permasalahan yang Melandasi Program Kerja Individu

1. Marchella Vindria Wihardian (23410273) Hukum, "Penyuluhan Hukum tentang Konsekuensi dan Pencegahan Keterlibatan Judi Online bagi Siswa Kelas VII SMP N 2 Panggang": Pernah terdapat kasus judi online yang melibatkan anak usia SMP di Padukuhan Blimbing, sementara literasi hukum anak mengenai status hukum, bentuk keterlibatan, dan konsekuensi hukum judi online masih minim, khususnya pada siswa kelas VII yang berada di masa transisi SD-SMP.

2. Endah Cahyani (23311546) Manajemen, "Pengembangan UMKM Rumahan Padukuhan Blimbing melalui Pendampingan Branding dan Pemasaran Digital": Sebagian besar UMKM rumahan (Emping, Keripik Pisang, Kerupuk Gandum, Menggleng, Donat, Meniran) masih dipasarkan terbatas di lingkup desa dan sekolah, belum memiliki strategi branding dan packaging yang menarik, serta belum memanfaatkan media digital (media sosial dan e-commerce) sebagai sarana promosi dan penjualan.

3. Ahmad Zaki Mubarak (23410204) Hukum, "Penyuluhan Bahaya dan Dampak Judi Online": Berangkat dari temuan kasus yang sama, kemudahan akses internet membuka peluang anak dan remaja terpapar judi online, sementara pemahaman siswa mengenai bahaya, dampak, dan cara menggunakan internet secara bijak masih perlu diperkuat, baik di lingkungan sekolah maupun keluarga.

4. Tiara Marzella (23613184) Farmasi, "SERAIPROTECT – Edukasi dan Demonstrasi Pembuatan Spray Antinyamuk Berbahan Dasar Serai (Cymbopogon citratus) sebagai Upaya Pencegahan Gigitan Nyamuk di Padukuhan Blimbing": Populasi nyamuk meningkat pada musim penghujan, warga masih bergantung pada spray antinyamuk pabrikan, dan belum mengetahui potensi serai sebagai bahan alami pembuatan spray antinyamuk meski mudah diperoleh di lingkungan sekitar.

5. Gizckha Ananda Nur Meidika (23320394) Psikologi (2 program):
- "Edukasi Psikologis: Membangun Identitas Diri, Resiliensi, serta Regulasi Diri yang Sehat" (Psikologi Perkembangan): Siswa kelas VII SMP N 2 Panggang berada pada masa transisi sekolah yang rentan terhadap tantangan pembentukan identitas diri, resiliensi, dan regulasi emosi, sementara pendampingan psikologis dari sekolah maupun orang tua masih terbatas.
- "Pendampingan Manajemen Organisasi bagi Pengurus OSIS SMPN 2 Panggang" (Psikologi Dinamika Kelompok dan Organisasi): Komunikasi internal OSIS belum efektif, sering terjadi miscommunication, anggota pasif, kecenderungan groupthink, serta keterampilan manajemen konflik pengurus yang belum optimal, sehingga pelaksanaan program kerja OSIS kurang efisien.

6. Chairun Nisa (23323154) Hubungan Internasional, "Pemetaan Geospasial Potensi Ekonomi dan UMKM Padukuhan Blimbing sebagai Katalis Paradiplomasi Desa dan Akselerator SDGs Tujuan 8": Belum tersedia instrumen peta potensi (geospatial mapping) yang memvisualisasikan sebaran UMKM per RT (RT 01 Menggleng, RT 02 Donat, RT 03 Emping, RT 04 Kerupuk Gandum, RT 05 Meniran, RT 06 Ubi); pendataan aset ekonomi desa masih konvensional sehingga sulit dipromosikan ke pihak luar maupun dijadikan basis kebijakan pemberdayaan ekonomi berbasis data.

7. Muhamad Dimas Rizky Darmawan (23523252) Kesehatan Masyarakat, "SIGIRI: Digitalisasi Layanan Posyandu Integrasi Layanan Primer (ILP) Padukuhan Blimbing": Seluruh proses pendaftaran, pencatatan, dan pelaporan Posyandu masih manual menggunakan kertas; jumlah kader aktif sangat terbatas (±7 orang) sehingga kewalahan mengatur antrean, terutama saat pelayanan Rematri dan Lansia digabung dalam satu hari tanpa mekanisme antrean yang jelas.

8. Muhammad Fikri Fatahillah (23524035) Teknik Elektro, "DILUTIBA (DIgitalisasi aLat Ukur TInggi BAdan) pada Dusun Blimbing": Pengukuran tinggi badan pada pelayanan Posyandu masih dilakukan manual dan menguras tenaga kader yang jumlahnya sangat terbatas (±3 orang aktif), menyebabkan perlambatan alur pelayanan dan penumpukan antrean karena belum ada fasilitas alat ukur berbasis teknologi.

9. M. Ihsan Qodri (23522082) Teknik Industri, "Penyuluhan dan Praktik Pengolahan Minyak Jelantah Menjadi Lilin di Padukuhan Blimbing": Minyak jelantah hasil rumah tangga warga (khususnya ibu-ibu PKK) belum dimanfaatkan secara optimal; hanya disimpan, dibuang, atau dijual sehingga berpotensi mencemari lingkungan apabila dibuang sembarangan, padahal berpotensi diolah menjadi produk bernilai guna seperti lilin.

	Secara umum, permasalahan-permasalahan tersebut menggambarkan bahwa Padukuhan Blimbing memiliki potensi sumber daya alam, budaya, dan ekonomi yang cukup baik (produk UMKM khas per RT, situs bersejarah Masjid Sunan Kalijaga, serta generasi muda yang aktif), namun belum diimbangi dengan sarana pendukung, tata kelola informasi, dan penguatan kapasitas yang memadai, baik dari sisi infrastruktur, keagamaan, maupun ekonomi.`,
  "Perencanaan Penyelesaian Permasalahan": `Berdasarkan permasalahan yang telah diidentifikasi pada bagian sebelumnya, tim KKN Unit 158 bersama Dosen Pembimbing Lapangan menyusun rencana penyelesaian masalah yang dituangkan dalam program kerja unit dan program kerja individu sebagai berikut:
A. Penyelesaian Masalah Program Kerja Unit

Bidang Infrastruktur dan Informasi Masyarakat

1. Pengadaan dan pemasangan plang nama tempat pada titik-titik strategis di jalan menuju destinasi/tempat bersejarah, dengan penetapan titik pemasangan melalui musyawarah bersama Dukuh, Ketua RT, dan tokoh masyarakat. Perawatan plang diserahkan kepada Karang Taruna agar sarana tetap terjaga setelah program KKN berakhir.

2. Pembangunan satu unit mading permanen di lokasi strategis yang mudah diakses seluruh warga, sebagai media informasi bersama pengganti kebiasaan menempel poster di dinding rumah maupun pohon, disertai kesepahaman dengan perangkat padukuhan dan Karang Taruna mengenai perawatannya ke depan.

	Bidang Dakwah Islamiyah dan Pendidikan 

1. Penyelenggaraan lomba keagamaan (mewarnai kaligrafi, adzan, serta bacaan dan gerakan sholat) dalam rangka peringatan Maulid Nabi Muhammad SAW, sebagai sarana menumbuhkan semangat belajar agama pada anak-anak dan remaja Padukuhan Blimbing.

2. Penyerahan sumbangan inventaris masjid berupa Iqro, Al-Qur'an, dan meja mengaji kepada Masjid Sunan Kalijaga, guna mendukung keberlanjutan kegiatan mengaji, dengan pelibatan takmir masjid dan tokoh agama sebagai mitra pelaksana sekaligus pengelola inventaris pasca-program.

B. Penyelesaian Masalah Program Kerja Individu

1. Marchella Vindria Wihardian. Menyelenggarakan penyuluhan hukum kepada siswa kelas VII SMP N 2 Panggang, dengan materi status hukum perjudian, bentuk keterlibatan, konsekuensi hukum, dan langkah pencegahan, disampaikan melalui pendekatan studi kasus sederhana agar siswa mampu mengenali, menolak, dan melaporkan ajakan judi online.

2. Ahmad Zaki Mubarak. Melaksanakan penyuluhan bahaya dan dampak judi online kepada siswa kelas VII, mendorong penggunaan internet secara bijak, serta membangun komunikasi dan kerja sama antara siswa, guru, sekolah, dan orang tua dalam upaya pencegahan berkelanjutan di lingkungan sekolah dan rumah.

3. Tiara Marzella. Memberikan edukasi mengenai serai (Cymbopogon citratus), kandungan, dan potensinya sebagai bahan alami, dilanjutkan demonstrasi pembuatan spray anti nyamuk berbahan dasar serai, penjelasan cara penggunaan dan penyimpanan, pembagian produk hasil demonstrasi kepada peserta, serta evaluasi pemahaman melalui survei sebelum dan sesudah kegiatan.

4. Gizckha Ananda Nur Meidika (2 program): 
    - Edukasi Psikologis: Penyusunan booklet "Who Am I & Emotional Maze", presentasi interaktif dan simulasi roleplay bagi siswa kelas VII, sesi edukasi parenting dan komunikasi efektif bagi orang tua, serta penyerahan dokumen peta asesmen dan poster psikoedukasi kepada sekolah.
    - Pendampingan OSIS: Penyusunan booklet manajemen organisasi dan leadership, edukasi interaktif dan pemetaan kondisi organisasi, simulasi studi kasus, serta coaching bagi pengurus OSIS SMPN 2 Panggang untuk meningkatkan komunikasi, dinamika kelompok, dan manajemen konflik. 

5. Endah Cahyani. Penyuluhan dan praktik analisis SWOT produk, pendampingan branding dan packaging (desain stiker kemasan informatif), edukasi dan praktik pemasaran online melalui pembuatan akun Shopee dan konten visual promosi, diselenggarakan dalam forum kolektif lintas RT disertai pendampingan lanjutan (follow-up).

6. Chairun Nisa. Penyusunan Peta Geospasial Potensi Ekonomi dan UMKM Padukuhan Blimbing berbasis geotagging, dilengkapi desain tata letak, informasi kontak usaha, dan legenda indikator, dengan penyerahan fisik peta berukuran besar (A1/A0) berbingkai beserta arsip soft file (JPEG/PDF) kepada perangkat desa untuk mendukung promosi dan pelaporan capaian SDGs.

7. Muhamad Dimas Rizky Darmawan. Membangun sistem digitalisasi layanan Posyandu (SIGIRI) berbasis web responsif (mobile friendly) yang dapat diakses melalui telepon genggam, diterapkan lebih dahulu pada kelompok Balita dan Remaja Putri yang sudah terbiasa menggunakan perangkat digital, sementara kelompok Lansia tetap dilayani dengan nomor antrean konvensional, disertai pendampingan teknis bagi kader.

8. Muhammad Fikri Fatahillah. Merancang dan memproduksi alat ukur tinggi badan digital berbasis sensor otomatis (DILUTIBA) yang mudah dioperasikan, memberikan edukasi dan simulasi cara kerja alat kepada kader Posyandu, serta menghibahkan alat tersebut sebagai inventaris resmi Posyandu Padukuhan Blimbing.

9. M. Ihsan Qodri. Menyelenggarakan penyuluhan pengelolaan minyak jelantah, praktik pengolahan minyak jelantah menjadi lilin bersama ibu-ibu PKK, serta menyusun panduan/SOP sederhana pengolahan minyak jelantah agar dapat diterapkan warga secara mandiri dan berkelanjutan.`,
  "Rencana Pengembangan": `Sejalan dengan road map KKN UII yang dilaksanakan secara bertahap dalam tiga periode di lokasi yang sama (Periode I: Penggalian Potensi Desa dan Perencanaan Program Unggulan, Periode II: Pengembangan Program Unggulan Desa, Periode III: Pengembangan Lanjutan Program Unggulan Desa hingga menuju Desa Mitra Mandiri), berikut rencana pengembangan Padukuhan Blimbing ke depan berdasarkan program-program yang telah dirintis pada Periode I ini:

A. Pengembangan Program Kerja Unit

1. Sarana Informasi dan Penunjuk Arah. Plang nama tempat yang telah terpasang pada 5 titik strategis diharapkan dapat dikembangkan lebih lanjut pada periode KKN berikutnya dengan menambah titik-titik lain yang belum terjangkau, serta diusulkan sebagai dasar pengajuan penunjuk jalan permanen ke pemerintah kabupaten. Mading yang telah dibangun diarahkan menjadi pusat informasi resmi padukuhan yang dikelola berkelanjutan oleh Karang Taruna, dengan pengembangan lanjutan berupa jadwal pembaruan informasi secara rutin (mingguan/bulanan).

2. Penguatan Dakwah dan Pendidikan Keagamaan. Kegiatan lomba peringatan Maulid Nabi Muhammad SAW diharapkan menjadi agenda tahunan rutin Masjid Sunan Kalijaga yang dapat dilanjutkan oleh takmir dan remaja masjid meski tanpa kehadiran mahasiswa KKN. Inventaris masjid (Iqro, Al-Qur'an, meja mengaji) yang telah diserahkan menjadi modal awal pengembangan TPA yang lebih terstruktur dan bervariasi pada periode selanjutnya.

B. Pengembangan Program Kerja Individu

1. Bidang Hukum dan Pendidikan Digital (Marchella & Ahmad Zaki). Materi penyuluhan bahaya dan konsekuensi hukum judi online berpotensi dikembangkan menjadi modul literasi digital berkelanjutan di SMP N 2 Panggang, bekerja sama dengan guru BK agar dapat diulang setiap tahun ajaran baru tanpa bergantung pada kehadiran mahasiswa KKN.

2. Bidang Kesehatan dan Farmasi (Tiara Marzella). Praktik pembuatan spray antinyamuk berbahan serai berpotensi dikembangkan menjadi usaha rumahan skala kecil oleh ibu-ibu PKK, mengingat bahan baku (serai) mudah diperoleh di lingkungan Padukuhan Blimbing.

3. Bidang Psikologi dan Kelembagaan Sekolah (Gizckha). Booklet "Who Am I & Emotional Maze" dan booklet manajemen organisasi OSIS dapat dijadikan modul pembinaan tetap oleh Guru BK dan pembina OSIS SMPN 2 Panggang untuk regenerasi pengurus OSIS setiap tahunnya.

4. Bidang Ekonomi dan UMKM (Endah Cahyani & Chairun Nisa). Akun e-commerce (Shopee) dan konten promosi yang telah dibuat perlu didampingi secara berkelanjutan pada periode KKN selanjutnya agar benar-benar aktif digunakan pelaku UMKM. Peta Geospasial Potensi Ekonomi dan UMKM yang telah diserahkan ke perangkat desa diarahkan menjadi basis data resmi kalurahan untuk pengembangan branding wilayah dan promosi ke luar desa (paradiplomasi desa), serta dapat diperbarui pada periode KKN berikutnya seiring bertambah/berubahnya pelaku UMKM.

5. Bidang Kesehatan Masyarakat dan Teknologi Tepat Guna (Dimas & Fikri). Sistem digitalisasi Posyandu (SIGIRI) yang saat ini diterapkan pada kelompok Balita dan Remaja Putri direncanakan diperluas ke kelompok Lansia secara bertahap, menyesuaikan tingkat literasi digital kader dan warga. Alat ukur tinggi badan digital (DILUTIBA) yang telah dihibahkan sebagai inventaris Posyandu diharapkan dirawat dan dikalibrasi ulang secara berkala agar tetap akurat dan dapat diadopsi oleh Posyandu di dusun-dusun lain se-Kalurahan Girisekar.

6. Bidang Lingkungan (M. Ihsan Qodri). Panduan/SOP pengolahan minyak jelantah menjadi lilin diharapkan dapat dikembangkan menjadi kegiatan rutin/usaha kecil kelompok ibu-ibu PKK, sekaligus diperluas menjadi program pengelolaan limbah rumah tangga lain di Padukuhan Blimbing pada periode berikutnya.

C. Arah Pengembangan Jangka Panjang

Secara keseluruhan, seluruh program yang telah dirintis pada Periode I ini  baik program Unit maupun program individu, diarahkan untuk terus dikembangkan pada Periode II dan III KKN UII di Padukuhan Blimbing yang sama, dengan penekanan pada penguatan kemandirian warga (Karang Taruna, Ibu-Ibu PKK, Kelompok Tani, kader Posyandu, dan Takmir Masjid Sunan Kalijaga) dalam mengelola sarana dan sistem yang telah dibangun, sehingga pada akhirnya Padukuhan Blimbing dapat mencapai status Desa Mitra Mandiri sesuai road map KKN UII.`,
};

const TEKS_SETELAH_TABEL_BLIMBING: Partial<Record<string, string>> = {
  "Sumber Daya Manusia (SDM)": `B. Komposisi Usaha
      Penduduk Padukuhan Blimbing terdiri dari berbagai kelompok usia, mulai dari anak-anak, remaja, usia produktif, hingga lansia. Keberadaan generasi muda cukup aktif, ditandai dengan adanya kelompok Karang Taruna, Ibu-Ibu PKK, Kelompok Wanita Tani, dll yang menjadi mitra utama program-program pemberdayaan di dusun ini.
  C. Mata Pencaharian Pokok
      Mata Pencaharian Pokok Sebagian besar warga Padukuhan Blimbing bermata pencaharian sebagai petani, dengan sebagian lainnya menjalankan usaha rumahan (UMKM) di bidang pangan olahan sebagai sumber penghasilan tambahan, seperti produksi Emping, Keripik Pisang, Kerupuk Gandum, Menggleng, Donat, dan Meniran serta juga kerja  buruh, peternak, PNS/perangkat desa, wiraswasta, dan perantau.
  D. Tingkat Perekonomian
      Tingkat perekonomian warga tergolong menengah ke bawah/menengah, dengan potensi UMKM rumahan yang sejauh ini masih dipasarkan terbatas di lingkup desa dan sekolah setempat, sebagaimana diuraikan pada kajian pengembangan UMKM Padukuhan Blimbing. Program pendampingan branding dan pemasaran digital yang dilaksanakan tim KKN Unit 158 diharapkan dapat meningkatkan taraf perekonomian warga melalui perluasan akses pasar.
  E. Pendidikan
      Padukuhan Blimbing dapat dikatakan sebagai pusat pendidikan di wilayah Kalurahan Girisekar, layaknya "kotanya" Girisekar dari sisi fasilitas pendidikan. Di dusun ini tersedia jenjang pendidikan yang cukup lengkap, mulai dari PAUD, TK, SD, hingga SMP. Keberadaan SMP Negeri 2 Panggang yang berlokasi di Padukuhan Blimbing menjadikan dusun ini sebagai tujuan pendidikan tingkat SMP bagi anak-anak dari dusun-dusun lain di sekitar Girisekar, tidak hanya bagi anak-anak Blimbing sendiri. Kondisi ini menegaskan peran strategis Padukuhan Blimbing sebagai pusat aktivitas pendidikan di wilayah kalurahan.
  F. Kelompok Masyarakat
      Padukuhan Blimbing memiliki beberapa kelompok masyarakat yang aktif berperan dalam kehidupan sosial warga, di antaranya Ibu-Ibu PKK, Kelompok Tani, Karang Taruna, dan Takmir Masjid Sunan Kalijaga. Keempat kelompok ini menjadi mitra strategis dalam pelaksanaan berbagai program pemberdayaan di dusun, termasuk program KKN Unit 158 baik di bidang UMKM (pendampingan branding dan pemasaran digital), infrastruktur dan informasi (plang jalan dan mading), maupun dakwah (Perlombaan anak TPA dalam peringatan Maulid Nabi Muhammad SAW dan sumbangan inventaris masjid).`,
};

const TABEL_BLIMBING: Partial<Record<string, TabelProfil>> = {
  "Sumber Daya Manusia (SDM)": {
    kolom: ["RT", "Jumlah KK", "Produk/Peluang Usaha"],
    baris: [
      ["RT 1", 35, "Menggleng"],
      ["RT 2", 33, "Donat"],
      ["RT 3", 22, "Emping"],
      ["RT 4", 35, "Kerupuk Gandum"],
      ["RT 5", 23, "Meniran"],
      ["RT 6", 25, "Ubi"],
    ],
  },
};

const GAMBAR_BLIMBING: Partial<Record<string, string>> = {
  "Peta Akses": "/image/PetaAksesBlimbinng.png",
  "Peta Desa dan Dusun": "/image/PetaDusunBlimbing.png",
};

const DOKUMENTASI_BLIMBING: FotoDokumentasi[] = [
  { src: "/image/blimbing/Danau Towet.mp4", keterangan: "Danau Towet" },
  { src: "/image/blimbing/Kembang Lamping.mp4", keterangan: "Kembang Lampir" },
  { src: "/image/blimbing/Masjid Sunan Kalijaga.mp4", keterangan: "Masjid Sunan Kalijaga" },
  { src: "/image/blimbing/UMKM Krupuk Gandum.mp4", keterangan: "UMKM Krupuk Gandum" },
  { src: "/image/blimbing/UMKM Tape Singkong.mp4", keterangan: "UMKM Tape Singkong" },
];

//Jeruken
const PROFIL_JERUKAN: Partial<Record<string, string>> = {
  "Potensi Umum": `Padukuhan Jeruken, Girisekar, Panggang memiliki luas wilayah sekitar 166.570 m² atau 16,66 hektare dan terdiri atas 1 dusun/pedukuhan dengan jumlah 141 Kepala Keluarga (KK). Secara administratif, wilayah ini berbatasan dengan Kalurahan Girisuko di sebelah utara dan barat, Padukuhan Pijenan di sebelah selatan, serta Kapanewon Paliyan di sebelah timur. Kondisi geografis wilayah didominasi oleh perbukitan karst yang curam dengan topografi karst dan iklim tropis. Jenis tanah yang terdapat di wilayah tersebut adalah Mediteran Merah-Kuning (Renzina/Kapur) dengan karakteristik tanah yang dipengaruhi oleh kondisi batuan kapur.`,
  "Sejarah Dusun": `Padukuhan Jeruken merupakan salah satu padukuhan yang terletak di Kalurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul. Nama Jeruken memiliki nilai historis yang erat kaitannya dengan perjalanan awal terbentuknya padukuhan ini dan telah menjadi identitas yang diwariskan secara turun-temurun oleh masyarakat setempat. Berdasarkan cerita lisan yang berkembang di masyarakat, Padukuhan Jeruken tidak terlepas dari peran seorang sesepuh yang dikenal dengan nama Mbah Jeruken. Beliau dipercaya sebagai salah satu tokoh awal yang menemukan serta membuka wilayah ini. Dalam upaya memberikan ciri khas dan identitas bagi wilayah yang ditempatinya, Mbah Jeruken memiliki gagasan agar setiap warga menanam pohon jeruk di belakang rumah masing-masing. Anjuran tersebut diterima dan dijalankan oleh masyarakat pada masa itu, sehingga penanaman pohon jeruk menjadi kebiasaan yang mengakar dan dilakukan secara turun-temurun. Dari kebiasaan inilah kemudian muncul kesepakatan bersama untuk menamai wilayah ini sebagai Padukuhan Jeruken, yang mencerminkan ciri khas serta sejarah awal padukuhan.

Seiring dengan perkembangan zaman, kebiasaan menanam pohon jeruk mulai ditinggalkan. Masyarakat beralih pada kegiatan pertanian tanaman pangan dan komoditas lain yang dinilai lebih mendukung pemenuhan kebutuhan hidup sehari-hari. Selain itu, setelah wafatnya Mbah Jeruken, tradisi penanaman jeruk perlahan memudar hingga tidak lagi menjadi kebiasaan utama masyarakat hingga saat ini. Meskipun demikian, peristiwa tersebut tetap memiliki keterkaitan erat dengan asal-usul penamaan Padukuhan Jeruken. Saat ini, Padukuhan Jeruken berkembang sebagai bagian dari wilayah Gunungkidul yang memiliki karakteristik geografis berupa perbukitan karst. Masyarakatnya dikenal memiliki semangat gotong royong yang tinggi, serta komitmen bersama untuk terus menjaga kebersamaan dan membangun padukuhan menuju kemajuan dan kesejahteraan bersama, tanpa melupakan nilai-nilai sejarah dan budaya yang menjadi jati diri wilayah.`,
  "Seni dan Budaya": ``,
  "Sumber Daya Alam (SDA)": `Padukuhan Jeruken memiliki potensi sumber daya alam yang cukup beragam dan berkaitan erat dengan karakteristik wilayahnya yang didominasi lahan kering dan kawasan perbukitan. Potensi tersebut dimanfaatkan masyarakat untuk kegiatan kehutanan rakyat, pertanian lahan kering, serta peternakan, yang sekaligus menjadi bagian dari aktivitas ekonomi masyarakat.

  1. Kehutanan Rakyat
  Kehutanan rakyat merupakan salah satu potensi sumber daya alam yang terdapat di Padukuhan Jeruken. Masyarakat memiliki dan memanfaatkan tanaman kayu, salah satunya jati, yang tumbuh di lahan milik masyarakat. Selain tanaman jati, terdapat pula berbagai vegetasi lain seperti kelapa dan bambu yang tumbuh secara alami. Vegetasi tersebut dapat dimanfaatkan masyarakat untuk berbagai kebutuhan, baik kebutuhan rumah tangga maupun kebutuhan ekonomi.

  2. Pertanian Lahan Kering
  Pertanian lahan kering merupakan salah satu bentuk pemanfaatan lahan yang dilakukan oleh masyarakat Padukuhan Jeruken. Kondisi lahan dan ketersediaan air membuat masyarakat menyesuaikan jenis tanaman yang dibudidayakan dengan kondisi lingkungan setempat. Singkong menjadi salah satu tanaman yang dimanfaatkan masyarakat, di samping berbagai tanaman pertanian lainnya. Pertanian lahan kering memiliki peran dalam mendukung kebutuhan pangan dan perekonomian masyarakat. Pengembangan pertanian dapat dilakukan dengan mengoptimalkan jenis tanaman yang sesuai dengan karakteristik lahan dan mempertimbangkan ketersediaan air, terutama pada musim kemarau.

  3. Peternakan Kambing dan Sapi
  Peternakan kambing merupakan salah satu potensi SDA yang cukup menonjol di Padukuhan Jeruken. Hal ini terlihat dari keberadaan Kelompok Ternak Sumber Gesang Makaryo Jeruken, yang telah mengembangkan usaha peternakan kambing secara berkelompok. Kelompok tersebut telah berdiri sejak 2004 dan pada 2014 tercatat memiliki sekitar 84 ekor kambing. Kelompok ini juga pernah mendapatkan pembinaan dari Fakultas Peternakan UGM serta menjadi tempat belajar mengenai peternakan kambing bagi mahasiswa dari berbagai daerah, termasuk mahasiswa dari Korea. Selain kambing, masyarakat Padukuhan Jeruken juga memelihara sapi sebagai salah satu bentuk aset peternakan. Kepemilikan kambing dan sapi tidak hanya menjadi sumber pendapatan, tetapi juga dapat berfungsi sebagai aset atau cadangan ekonomi keluarga yang dapat dijual ketika masyarakat menghadapi kebutuhan atau permasalahan ekonomi. Potensi peternakan juga didukung oleh ketersediaan sumber pakan dari lingkungan sekitar. Namun, ketersediaan pakan hijauan dapat dipengaruhi oleh musim, sehingga pengembangan pakan alternatif dan pakan fermentasi dapat menjadi salah satu upaya untuk mendukung keberlanjutan peternakan masyarakat.`,
  "Sumber Daya Manusia (SDM)": `Dusun Jeruken di Desa Girisekar, Kecamatan Panggang, memiliki modal sosial dan potensi Sumber Daya Manusia (SDM) yang sangat krusial dalam menggerakkan perekonomian wilayahnya yang kini berada pada fase berkembang. Dihuni oleh 141 Kepala Keluarga (KK), komposisi demografi dusun ini menunjukkan fondasi tenaga kerja yang solid dengan ketersediaan usia produktif yang memadai, yakni 149 orang dewasa dan 74 remaja, yang memegang peranan penting sebagai tulang punggung keluarga di tengah keberadaan 118 lansia serta 85 anak-anak dan balita. Secara sosiokultural, masyarakatnya disatukan oleh nilai-nilai guyub rukun khas penganut Islam dengan aliran Ahli Sunnah Wal Jamaah, yang menjadi landasan kuat dalam membangun solidaritas dan kerja sama komunal. Dari segi pendidikan, meskipun struktur dominan masih dipegang oleh lulusan pendidikan dasar dan menengah dengan 178 orang lulusan SD/MI dan 114 orang lulusan SMP/MTs, kesadaran untuk maju mulai terlihat nyata dengan adanya 74 warga berpendidikan SMA/SMK dan 6 orang sarjana (S1) yang sangat berpotensi menjadi pelopor inovasi desa. Kapasitas dan keuletan SDM ini tercermin dari etos kerja warga yang tangguh dalam mengelola mata pencaharian utama sebagai petani dan peternak, sekaligus mulai berani melakukan diversifikasi ekonomi melalui tumbuhnya produksi olahan rumahan (UMKM), sehingga membuka peluang besar bagi Dusun Jeruken untuk terus melesatkan kesejahteraan masyarakatnya di masa mendatang.`,
  "Kelembagaan": `Kelembagaan di Padukuhan Jeruken terdiri atas unsur pemerintahan padukuhan, lembaga kemasyarakatan, lembaga pendidikan, serta kelompok masyarakat yang mendukung berbagai kegiatan dan kebutuhan masyarakat. Keberadaan lembaga-lembaga tersebut berperan dalam penyelenggaraan pemerintahan, pelayanan masyarakat, kegiatan kesehatan, pendidikan, kepemudaan, serta pengembangan potensi ekonomi masyarakat.
  
  1. Lembaga Pemerintahan Padukuhan
  Struktur pemerintahan Padukuhan Jeruken terdiri atas 1 orang Dukuh, 1 RW, dan 6 RT. Dukuh berperan dalam mengoordinasikan penyelenggaraan pemerintahan dan pelayanan masyarakat di tingkat padukuhan serta menjadi penghubung antara masyarakat dengan pemerintahan kalurahan. Sementara itu, RW dan RT berperan dalam membantu koordinasi masyarakat berdasarkan wilayah masing-masing, termasuk dalam penyampaian informasi, pendataan warga, pelaksanaan kegiatan kemasyarakatan, serta penyampaian kebutuhan masyarakat kepada pemerintah padukuhan maupun kalurahan.

  2. Lembaga Kemasyarakatan
  Lembaga kemasyarakatan di Padukuhan Jeruken menjadi wadah partisipasi masyarakat dalam berbagai kegiatan sosial, kesehatan, dan kepemudaan. Lembaga kemasyarakatan yang terdapat di Padukuhan Jeruken meliputi:

  a. Kader KB dan Kesehatan
  Kader KB dan Kesehatan memiliki peran dalam mendukung pelaksanaan kegiatan kesehatan masyarakat di Padukuhan Jeruken. Kader terlibat dalam pelaksanaan berbagai kegiatan Posyandu Balita, Posyandu Remaja, dan Posyandu Lansia sesuai dengan kelompok sasaran masing-masing. Pada Posyandu Balita, kader membantu pelaksanaan kegiatan pemantauan pertumbuhan dan kesehatan balita serta mendukung pelayanan dan penyampaian informasi kesehatan kepada orang tua. Pada Posyandu Remaja, kader membantu pelaksanaan kegiatan pemantauan kesehatan remaja serta mendukung penyampaian informasi yang berkaitan dengan kesehatan remaja. Sementara itu, pada Posyandu Lansia, kader membantu pelaksanaan kegiatan pemantauan kondisi kesehatan dan pelayanan kesehatan dasar bagi masyarakat lanjut usia. Selain terlibat dalam kegiatan Posyandu, kader juga berperan sebagai penghubung antara masyarakat dengan tenaga kesehatan, terutama dalam menyampaikan informasi kesehatan serta mendukung pelaksanaan kegiatan kesehatan di tingkat padukuhan.

  b. Karang Taruna Sinar Muda
  Karang Taruna Sinar Muda merupakan wadah bagi pemuda Padukuhan Jeruken untuk berpartisipasi dalam kegiatan sosial dan kemasyarakatan. Karang Taruna menjadi ruang bagi pemuda untuk membangun kerja sama, meningkatkan keterlibatan dalam kegiatan padukuhan, serta mengembangkan kepedulian terhadap lingkungan dan masyarakat. Keberadaan Karang Taruna juga memiliki peran dalam mendukung pelaksanaan berbagai kegiatan kepemudaan, sosial, dan kemasyarakatan di Padukuhan Jeruken
  
  3. Lembaga Pendidikan
  Lembaga pendidikan yang terdapat di Padukuhan Jeruken meliputi MI YAPPI, TK Masyitoh 7, dan KB Cahaya Ilmu Muda II. Keberadaan lembaga pendidikan tersebut mendukung pemenuhan kebutuhan pendidikan masyarakat, khususnya bagi anak-anak pada jenjang pendidikan anak usia dini hingga pendidikan dasar. Selain sebagai tempat berlangsungnya kegiatan pembelajaran, lembaga pendidikan juga menjadi bagian dari lingkungan sosial masyarakat dan dapat menjadi sarana pendukung dalam kegiatan yang melibatkan anak, orang tua, maupun masyarakat sekitar.
  
  4. Kelompok Masyarakat Bidang Peternakan
  Kelompok Ternak Sumber Gesang Makaryo merupakan salah satu kelompok masyarakat di Padukuhan Jeruken yang bergerak dalam bidang peternakan, khususnya pengembangan ternak kambing. Kelompok ini telah berdiri sejak tahun 2004 dan menjadi wadah masyarakat dalam mengembangkan kegiatan peternakan secara berkelompok. Dalam perkembangannya, kelompok ini pernah mengikuti lomba kelompok ternak tingkat provinsi pada tahun 2012 dan memperoleh juara III. Kelompok Ternak Sumber Gesang Makaryo juga pernah mendapatkan pembinaan dari Fakultas Peternakan Universitas Gadjah Mada. Pada tahun 2014, kelompok ini tercatat memiliki 84 ekor kambing. Kelompok tersebut juga pernah menjadi tempat belajar mengenai pemeliharaan kambing dan pembuatan kandang bagi mahasiswa dari Korea serta dikunjungi oleh berbagai pihak yang ingin mempelajari kegiatan peternakan yang dikembangkan di Jeruken. Keberadaan kelompok ternak memiliki potensi dalam mendukung perekonomian masyarakat Padukuhan Jeruken. Selain menjadi wadah pengembangan usaha peternakan, kepemilikan ternak seperti kambing dan sapi juga dapat menjadi aset ekonomi yang dapat dimanfaatkan masyarakat untuk memenuhi kebutuhan keluarga.`,
  "Prasarana dan Sarana": `Prasarana dan sarana di Padukuhan Jeruken, Kalurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul tersedia untuk mendukung berbagai aktivitas dan kebutuhan masyarakat dalam kehidupan sehari-hari. Dalam bidang transportasi, masyarakat menggunakan kendaraan roda dua dan roda empat sebagai sarana utama untuk menunjang mobilitas. Sementara itu, komunikasi antarwarga telah didukung oleh penggunaan telepon seluler yang memudahkan penyebaran informasi dan interaksi masyarakat. Dalam pemenuhan kebutuhan air, masyarakat masih mengandalkan pembelian air serta penampungan air hujan, terutama karena keterbatasan sumber air yang tersedia di wilayah tersebut. Pada bidang keagamaan, terdapat Masjid Aoliya dan Masjid Al-Mujahidin yang digunakan sebagai sarana ibadah dan kegiatan keagamaan masyarakat. Di bidang kesehatan, tersedia Posyandu yang menjadi sarana pelayanan kesehatan dasar bagi masyarakat. Selain itu, Balai Dusun dimanfaatkan sebagai sarana kegiatan masyarakat, seperti pertemuan, musyawarah, dan berbagai kegiatan sosial kemasyarakatan.`,
  "Permasalahan yang Dihadapi": `1. Ketahanan Pangan dan Ketersediaan Pakan Ternak pada Musim Kemarau
Padukuhan Jeruken memiliki karakteristik wilayah dengan lahan yang relatif kering. Kondisi tersebut menjadi tantangan bagi masyarakat dalam mempertahankan produktivitas pertanian dan ketersediaan pakan ternak, terutama ketika memasuki musim kemarau. Pada musim kemarau, hasil pertanian dapat mengalami penurunan akibat keterbatasan air dan kondisi lahan yang lebih kering. Kondisi yang sama juga berdampak pada ketersediaan pakan hijauan bagi ternak, sehingga masyarakat yang memelihara kambing dan sapi perlu menghadapi keterbatasan pakan selama musim tersebut. Kondisi ini menjadi tantangan bagi masyarakat yang mengandalkan pertanian dan peternakan sebagai sumber pemenuhan kebutuhan sekaligus pendapatan keluarga. Oleh karena itu, diperlukan upaya untuk meningkatkan ketahanan pangan serta menjaga ketersediaan pakan ternak yang dapat menyesuaikan dengan kondisi musim kemarau.

2. Akses Air Bersih yang Belum Merata
Ketersediaan air bersih masih menjadi salah satu permasalahan yang dihadapi sebagian masyarakat Padukuhan Jeruken. Sebelum seluruh wilayah memperoleh akses jaringan air, masyarakat yang tidak memiliki sumber air yang mencukupi perlu membeli air bersih dengan harga sekitar Rp150.000 per tangki, dengan kapasitas 1.000 liter. Kondisi tersebut dapat menjadi beban tambahan bagi pengeluaran rumah tangga, terutama pada musim kemarau ketika kebutuhan dan penggunaan air meningkat. PDAM baru-baru ini telah diresmikan di Padukuhan Jeruken, sehingga menjadi perkembangan positif dalam pemenuhan kebutuhan air bersih masyarakat. Namun, akses jaringan PDAM belum menjangkau seluruh rumah, sehingga sebagian masyarakat masih perlu mengandalkan sumber air lain atau membeli air bersih untuk memenuhi kebutuhan sehari-hari. Dengan demikian, permasalahan yang dihadapi saat ini tidak hanya berkaitan dengan ketersediaan air, tetapi juga pemerataan akses terhadap layanan air bersih bagi seluruh masyarakat Padukuhan Jeruken.

3. Keterbatasan Penerangan Jalan di Wilayah RT 1 
Pada aspek infrastruktur, masih terdapat ruas jalan di sekitar wilayah RT 1 Padukuhan Jeruken hingga menuju perbatasan Kalurahan Girisuko yang minim penerangan, terutama pada malam hari. Kondisi jalan yang gelap menyebabkan jarak pandang pengguna jalan menjadi terbatas, khususnya bagi masyarakat yang menggunakan kendaraan roda dua maupun roda empat pada malam hari. Minimnya penerangan juga membuat kondisi jalan dan lingkungan sekitar menjadi kurang terlihat dengan jelas, sehingga dapat meningkatkan risiko bagi pengguna jalan serta mengurangi rasa aman dan keselamatan saat melintas.`,
  "Perencanaan Penyelesaian Permasalahan": `**Membuat sebuah tiang reflektor cahaya menggunakan pipa sebagai alat penerangan pantulan cahaya kendaraan sederhana**

Salah satu permasalahan yang ditemukan adalah keterbatasan penerangan pada beberapa ruas jalan di sekitar RT 1 hingga menuju perbatasan Kalurahan Girisuko. Kondisi jalan yang minim penerangan menyebabkan visibilitas pengguna jalan terbatas pada malam hari, terutama pada ruas jalan yang tidak memiliki penerangan yang memadai. Oleh karena itu, diperlukan upaya yang dapat membantu meningkatkan keterlihatan kondisi jalan tanpa bergantung pada penambahan sumber listrik. Sebagai bentuk penyelesaian terhadap permasalahan tersebut, KKN UII 73 Unit 157 telah melaksanakan penyediaan dan pemasangan reflektor jalan pada titik-titik yang dinilai membutuhkan. Reflektor dipilih karena dapat memantulkan cahaya dari lampu kendaraan sehingga membantu pengguna jalan mengenali keberadaan dan arah jalan ketika melintas pada malam hari. Pemasangan dilakukan dengan memanfaatkan infrastruktur yang telah tersedia, sehingga tidak memerlukan pembangunan fasilitas baru yang membutuhkan sumber listrik.

Reflektor dipasang pada tiang-tiang beton yang sudah tidak berfungsi dan berada di sepanjang ruas jalan yang minim penerangan. Selain memanfaatkan tiang yang telah tersedia, reflektor juga dipasang pada titik-titik lain yang membutuhkan penanda menggunakan pipa sebagai media pemasangan yang ditempelkan reflektor. Penentuan lokasi pemasangan dilakukan dengan mempertimbangkan kondisi jalan, tingkat kegelapan, serta kebutuhan visibilitas pengguna jalan, terutama pada ruas dari sekitar RT 1 hingga perbatasan Kalurahan Girisuko. Pemasangan reflektor ini menjadi upaya sederhana dan tepat guna untuk membantu meningkatkan visibilitas jalan pada malam hari, sekaligus memanfaatkan fasilitas yang sudah tersedia di lingkungan masyarakat. Dengan adanya reflektor pada titik-titik yang strategis, pengguna jalan diharapkan dapat lebih mudah mengenali kondisi dan arah ruas jalan ketika terkena sorot lampu kendaraan, sehingga dapat mendukung keamanan dan kenyamanan masyarakat dalam menggunakan akses jalan pada malam hari.`,
  "Rencana Pengembangan": ``,
};

const GAMBAR_JERUKAN: Partial<Record<string, string>> = {
  "Peta Akses": "/image/PetaJeruken.png",
  "Peta Desa dan Dusun": "/image/PetaJeruken.png",
};

const DOKUMENTASI_JERUKAN: FotoDokumentasi[] = [
  { src: "/image/jeruken/IMG_0520.mp4", keterangan: "" },
];

//Krambil
const PROFIL_KRAMBIL: Partial<Record<string, string>> = {
  "Potensi Umum": `Luas Wilayah: 122,2805 Ha
Batas Wilayah: Utara: Padukuhan Warak, Selatan: Kalurahan Girikarto, Timur: Kecamatan Saptosari, Barat: Kalurahan Girimulyo.
Jumlah Dusun/Pedukuhan: 9 Padukuhan
Jumlah Kepala Keluarga (KK): 152 Kepala Keluarga
Topografi dan Iklim: Perbukitan karst dan iklim tropis dengan dua musim.
Kondisi Geografis: Perbukitan dan kawasan karst yang cenderung kering.
Jenis dan Kesuburan Tanah: Tingkat kesuburan tanah tergolong sedang hingga rendah dan sangat dipengaruhi oleh ketersediaan air.`,
  "Sejarah Dusun": `Padukuhan Krambil memiliki sejarah yang berkaitan erat dengan kondisi lingkungan wilayah pada masa awal terbentuknya. Berdasarkan penuturan Kepala Dukuh Krambil, pada zaman dahulu wilayah Padukuhan Krambil banyak ditumbuhi oleh pohon kelapa. Bahkan, hampir setiap rumah warga pada saat itu memiliki pohon kelapa di sekitar pekarangan rumahnya. Keberadaan pohon kelapa yang melimpah tersebut kemudian menjadi salah satu ciri khas wilayah dan kehidupan masyarakat setempat. 

  Nama “Krambil” sendiri berasal dari bahasa Jawa yang berarti kelapa. Penamaan tersebut diberikan sebagai bentuk penggambaran kondisi wilayah pada masa dahulu yang banyak terdapat pohon kelapa. Seiring perkembangan waktu, nama Krambil tetap digunakan dan menjadi identitas wilayah hingga saat ini. 

  Nilai sejarah Padukuhan Krambil tidak terlepas dari hubungan masyarakat dengan kondisi alam dan lingkungan tempat tinggalnya. Keberadaan pohon kelapa yang dahulu menjadi ciri khas wilayah menjadi dasar asal-usul penamaan Padukuhan Krambil. Berdasarkan informasi yang diperoleh, belum terdapat peristiwa khusus maupun tokoh tertentu yang secara khusus tercatat sebagai latar belakang berdirinya Padukuhan Krambil. Oleh karena itu, sejarah dan identitas Padukuhan Krambil lebih dikenal melalui asal-usul namanya yang berkaitan dengan kondisi lingkungan dan penuturan masyarakat setempat.`,
  "Seni dan Budaya": `Padukuhan Krambil memiliki seni dan budaya yang masih dilestarikan oleh masyarakat, salah satunya adalah tradisi Sedekah Labuh. Tradisi ini merupakan salah satu upacara adat yang telah dilaksanakan secara turun-temurun oleh masyarakat setempat. Sedekah Labuh menjadi bagian dari kearifan lokal yang mencerminkan kehidupan sosial dan budaya masyarakat Padukuhan Krambil. Tradisi tersebut hingga saat ini masih dilestarikan sebagai bentuk upaya menjaga dan meneruskan warisan budaya kepada generasi berikutnya.`,
  "Sumber Daya Alam (SDA)": `Padukuhan Krambil memiliki potensi sumber daya alam yang cukup beragam, terutama pada sektor pertanian dan perkebunan. Kondisi wilayah yang didominasi lahan perbukitan dan tanah kering dimanfaatkan masyarakat untuk kegiatan pertanian, terutama tanaman musiman serta tanaman perkebunan. Selain itu, keberadaan pohon kelapa yang sejak dahulu banyak tumbuh di wilayah Padukuhan Krambil juga menjadi salah satu potensi sumber daya alam yang menjadi ciri khas wilayah.
  
  Potensi sumber daya alam lainnya dapat dikembangkan melalui pemanfaatan lahan untuk peternakan serta pengembangan potensi lingkungan dan kearifan lokal masyarakat. Kondisi alam Padukuhan Krambil juga memiliki potensi untuk dikembangkan sesuai dengan karakteristik wilayah dan kebutuhan masyarakat setempat.`,
  "Sumber Daya Manusia (SDM)": `Padukuhan Krambil memiliki jumlah penduduk sebanyak 729 jiwa yang terdiri dari 152 Kepala Keluarga (KK). Komposisi penduduk terdiri atas kelompok usia anak-anak, remaja, usia produktif, hingga lanjut usia. Penduduk usia produktif merupakan salah satu potensi tenaga kerja yang mendukung berbagai kegiatan ekonomi dan pembangunan di wilayah Padukuhan Krambil. 

  Mata pencaharian penduduk beragam, antara lain petani, nelayan, peternak, pekerja swasta, pedagang, buruh, pengusah serta pekerjaan lainnya. Kondisi perekonomian masyarakat pada umumnya didukung oleh kegiatan pertanian, peternakan, dan pekerjaan di berbagai sektor. Dari aspek keagamaan, masyarakat Padukuhan Krambil memeluk agama dan menjalankan kepercayaan sesuai dengan keyakinan masing-masing. 

  Tingkat pendidikan penduduk juga beragam, mulai dari pendidikan dasar, menengah, hingga pendidikan tinggi. Keberagaman latar belakang pendidikan dan mata pencaharian tersebut menjadi salah satu potensi sumber daya manusia yang dapat mendukung perkembangan dan pembangunan Padukuhan Krambil.`,
  "Kelembagaan": `Padukuhan Krambil memiliki beberapa kelembagaan yang berperan dalam mendukung pemerintahan, pembangunan, pemberdayaan, serta kehidupan sosial masyarakat. Kelembagaan yang terdapat di Padukuhan Krambil meliputi Lembaga Pembangunan Masyarakat Padukuhan (LPMP), Pemberdayaan dan Kesejahteraan Keluarga (PKK), Karang Taruna, dan Pos Pelayanan Terpadu (Posyandu). 

  LPMP berperan dalam mendukung pelaksanaan pembangunan dan pemberdayaan masyarakat di tingkat padukuhan. PKK berperan dalam kegiatan pemberdayaan keluarga dan peningkatan kesejahteraan masyarakat. Karang Taruna menjadi wadah bagi generasi muda untuk berpartisipasi dalam kegiatan sosial, kepemudaan, dan pembangunan. Sementara itu, Posyandu berperan dalam memberikan pelayanan kesehatan dasar bagi masyarakat, khususnya dalam pemantauan kesehatan ibu dan anak serta kegiatan kesehatan masyarakat lainnya. 

  Keberadaan berbagai kelembagaan tersebut menjadi potensi sosial yang mendukung partisipasi, gotong royong, pemberdayaan, dan kesejahteraan masyarakat Padukuhan Krambil.
`,
  "Peta Desa dan Dusun": `**UMKM Milik BG Group**

BG Grup merupakan usaha milik Bapak Ismawanto atau yang lebih dikenal sebagai Pak BG yang memiliki beberapa bidang usaha di Padukuhan Krambil. Berdasarkan hasil observasi, terdapat beberapa usaha yang dijalankan oleh BG Grup, yaitu sebagai berikut:

- Gudang Lelang Pak BG
Gudang Lelang Pak BG merupakan usaha yang bergerak dalam bidang jual beli barang bekas dan berlokasi di Padukuhan Krambil. Usaha ini menyediakan berbagai jenis barang bekas yang masih memiliki nilai guna dan dapat dimanfaatkan kembali oleh masyarakat. Salah satu produk yang diperjualbelikan berupa meubel, seperti berbagai perabot dan perlengkapan rumah tangga. Melalui kegiatan jual beli barang bekas, Gudang Lelang Pak BG menjadi salah satu pilihan bagi masyarakat yang membutuhkan perabot dengan harga lebih terjangkau sekaligus mendukung pemanfaatan kembali barang yang masih layak digunakan.

- Roti Bakar
Usaha Roti Bakar Pak BG merupakan usaha kuliner yang berada di sekitar Jalur Jalan Lintas Selatan (JLS). Usaha ini mulai beroperasi pada sore hari dengan menyediakan roti bakar sebagai produk utama. Lokasi usaha yang berada di sekitar JLS memberikan kemudahan akses bagi masyarakat sekitar maupun pengguna jalan yang melintas. Roti Bakar milik Pak BG buka sore hari juga menjadikan usaha ini sebagai salah satu pilihan kuliner bagi masyarakat yang melakukan aktivitas atau perjalanan pada waktu tersebut. Usaha roti bakar ini menjadi salah satu bentuk kegiatan usaha kuliner yang dikembangkan oleh Pak BG di wilayah Padukuhan Krambil.

- Martabak
Usaha Martabak Pak BG juga merupakan usaha kuliner yang berlokasi di sekitar Jalur Jalan Lintas Selatan (JLS). Usaha ini buka pada sore hari dan menyediakan martabak sebagai produk utama yang ditawarkan kepada konsumen. Keberadaan usaha di kawasan JLS memungkinkan produk kuliner tersebut menjangkau masyarakat sekitar sekaligus pengguna jalan yang melintas. Usaha martabak ini menjadi bagian dari kegiatan usaha kuliner Pak BG yang turut menambah keberagaman pilihan makanan yang tersedia di sekitar Padukuhan Krambil.

**Pak Gunanto Palawija**
Usaha Pak Gunanto merupakan usaha perdagangan hasil pertanian yang telah dijalankan secara turun-temurun dalam keluarga. Pak Gunanto yang saat ini berusia 36 tahun meneruskan usaha yang sebelumnya telah dijalankan oleh orang tuanya. Keterlibatannya dalam usaha tersebut dimulai pada tahun 2018 dengan berjualan pisang. Seiring berjalannya waktu, jenis komoditas yang diperdagangkan semakin beragam, tidak hanya pisang tetapi juga kacang, jagung, gaplek, padi, ubi-ubian, tela, dan kimpul. Meskipun demikian, pisang tetap menjadi komoditas utama dalam kegiatan usahanya. Dalam perkembangannya, Pak Gunanto mendapat peluang untuk menjadi salah satu pemasok pisang dalam program Makan Bergizi Gratis (MBG). Kegiatan pemasokan tersebut telah dilakukan sejak 18 Oktober 2025 hingga saat ini. Pak Gunanto saat ini menyuplai pisang kepada 8 dapur SPPG dengan jumlah pasokan sekitar 600–1.000 sisir pisang setiap minggu. Kegiatan tersebut menjadi tambahan dari kegiatan perdagangan yang tetap dijalankan melalui pasar tradisional. Selain memasok pisang untuk kebutuhan MBG, Pak Gunanto masih melakukan penjualan secara langsung di Pasar Argosari, Wonosari, tepatnya di lantai 2, Blok 14. Kegiatan di pasar dilakukan setiap pagi. Persiapan dan perjalanan menuju pasar dimulai sekitar pukul 03.00–04.00, kemudian kegiatan penjualan berlangsung hingga sekitar pukul 10.00–12.00. Sementara itu, kegiatan penyediaan pisang untuk MBG dilakukan pada sore hari. Dengan pembagian waktu tersebut, kegiatan perdagangan di pasar dan pemasokan untuk MBG dapat tetap dilakukan secara bersamaan. Dari sisi pemasaran, usaha Pak Gunanto masih lebih banyak mengandalkan pemasaran secara konvensional melalui pasar tradisional dan komunikasi langsung dengan pelanggan. Pemanfaatan media digital saat ini masih terbatas pada WhatsApp (WA), yang digunakan untuk menerima pemesanan dari pelanggan. Instagram, Facebook, dan TikTok belum digunakan sebagai media promosi. Dalam melakukan pemesanan pisang, pelanggan biasanya menyampaikan jumlah kebutuhan dan waktu pisang tersebut akan dikonsumsi.

- Catering Makanan Berat dan Makanan Ringan Milik Ibu Hesti
UMKM Catering Ibu Hesti merupakan salah satu usaha mikro yang berkembang di lingkungan Padukuhan Krambil, Desa Girisekar, dan dikelola secara langsung oleh pemiliknya, yaitu Ibu Hesti. Usaha ini bergerak di bidang makanan untuk mendukung berbagai acara maupun kegiatan yang diselenggarakan oleh masyarakat sekitar seperti rapat warga, pengajian, tahlilan, arisan, serta berbagai kegiatan sosial dan keagamaan lainnya yang membutuhkan penyediaan konsumsi dalam jumlah tertentu. Dalam menjalankan usahanya, Ibu Hesti tidak hanya menyediakan menu nasi kotak lengkap dengan lauk-pauk sebagai menu makanan berat, tetapi juga menyediakan aneka pilihan makanan ringan atau snack box yang biasa digunakan untuk kebutuhan coffee break atau jamuan ringan dalam suatu acara. Selain kedua produk utama tersebut, Ibu Hesti juga melayani pemesanan kue, baik kue-kue tradisional maupun kue untuk kebutuhan acara tertentu, sehingga produk yang ditawarkan menjadi lebih variatif dan mampu memenuhi kebutuhan konsumen yang beragam. Keberadaan usaha catering ini cukup memberikan manfaat bagi masyarakat di sekitar Desa Girisekar, karena warga tidak perlu mencari jasa catering hingga ke luar desa apabila ingin menyelenggarakan suatu acara, sehingga proses persiapan konsumsi menjadi lebih praktis, efisien, dan tetap terjangkau dari segi harga.`,
  "Prasarana dan Sarana": `Pengembangan prasarana dan sarana di Dusun Krambil mendukung mobilitas serta konektivitas antar warga secara efektif. Sektor transportasi didukung oleh keberadaan jalan utama dan jalan lingkungan yang dilengkapi penerangan jalan umum, sementara mobilitas harian warga mengandalkan kendaraan pribadi seperti sepeda motor, mobil, dan pikap pengangkut hasil bumi. Di bidang komunikasi, ketersediaan jaringan pemancar sinyal seluler dan internet lokal memungkinkan masyarakat memanfaatkan telepon pintar berakses 4G, yang juga dipadukan dengan pengeras suara warga serta papan informasi dusun untuk penyebaran berita penting. 

  Untuk kebutuhan air harian maupun pemanfaatan lahan pertanian, masyarakat mengandalkan penampungan air tadah hujan (PAH) dan pasokan air pasokan luar. Kehidupan sosial dan tata kelola lingkungan berpusat di Rumah Dukuh yang berfungsi sebagai tempat pelayanan administrasi dusun, didampingi balai pertemuan RT/RW untuk kegiatan musyawarah. Keamanan lingkungan disokong oleh keberadaan pos ronda aktif di setiap wilayah yang dilengkapi perlengkapan siskamling swadaya. 

  Fasilitas keagamaan masyarakat ditunjang oleh keberadaan masjid dusun krambil  sebagai pusat ibadah utama serta musala di tingkat RT. Pada sektor kesehatan, layanan rutin Posyandu balita dan lansia berjalan dengan dukungan kader kesehatan setempat yang terhubung langsung ke Puskesmas Pembantu maupun Puskesmas kecamatan. Pemenuhan kebutuhan pendidikan, ekonomi, dan kegiatan kemasyarakatan lainnya diakomodasi melalui gedung PAUD/TK, keberadaan warung kelontong warga, lapangan olahraga, tempat pemakaman umum, serta wadah kegiatan pemuda Karang Taruna.`,
  "Permasalahan yang Dihadapi": `Berdasarkan hasil asesmen mendalam bersama Dosen Pembimbing Lapangan (DPL) dan masyarakat, Dusun Krambil menghadapi krisis sosial-ekonomi mendesak akibat maraknya praktik judi online (slot) dan pinjaman online (pinjol). Kemudahan akses internet yang tidak diimbangi dengan literasi keuangan dan digital yang memadai membuat banyak warga, khususnya usia produktif dan pemuda, terjebak dalam kecanduan judi daring. Kerugian finansial yang menumpuk mendorong sebagian warga mengambil jalan pintas melalui pinjaman online, yang pada akhirnya menjerat mereka dalam akumulasi utang berbunga tinggi dan melemahkan ketahanan ekonomi keluarga. 

Selain permasalahan sosial-ekonomi tersebut, Dusun Krambil juga menghadapi permasalahan keterbatasan pasokan air bersih, terutama untuk memenuhi kebutuhan sehari-hari masyarakat. Kondisi geografis wilayah yang didominasi perbukitan dan lahan karst menyebabkan ketersediaan air sangat dipengaruhi oleh kondisi musim. Pada musim kemarau, pasokan air bersih cenderung berkurang sehingga masyarakat mengalami kesulitan dalam memenuhi kebutuhan dasar, seperti mandi, mencuci, memasak, dan kebutuhan sanitasi. Keterbatasan tersebut menjadi permasalahan penting karena air bersih merupakan kebutuhan dasar yang berpengaruh langsung terhadap kesehatan, kebersihan lingkungan, dan kualitas hidup masyarakat. 

Krisis ekonomi ini berjalan berdampingan dengan penurunan kualitas kehidupan sosial akibat maraknya konsumsi minuman keras dan penyalahgunaan obat-obatan terlarang. Kebiasaan mengonsumsi miras mengikis produktivitas harian warga serta menjadi pemantik timbulnya perselisihan di lingkungan pergaulan. Sementara itu, peredaran obat terlarang yang menyasar kelompok usia muda mengancam kesehatan fisik, mental, serta masa depan generasi penerus di dusun tersebut. 

Permasalahan keterbatasan air bersih semakin memperberat kondisi kehidupan masyarakat, terutama bagi keluarga yang telah menghadapi tekanan ekonomi. Masyarakat tidak hanya dituntut untuk memenuhi kebutuhan ekonomi sehari-hari, tetapi juga harus menghadapi keterbatasan akses terhadap kebutuhan dasar berupa air bersih. Kondisi tersebut berpotensi meningkatkan beban rumah tangga dan menurunkan kualitas kehidupan masyarakat. 

Kombinasi antara kerentanan finansial, keterbatasan akses terhadap air bersih, dan perilaku berisiko ini memicu dampak turunan yang serius terhadap keharmonisan masyarakat Dusun Krambil. Beban psikologis akibat utang yang menumpuk, efek kecanduan, serta tekanan dalam memenuhi kebutuhan hidup sehari-hari menciptakan ketegangan di lingkungan sosial, mengikis rasa saling percaya antarwarga, serta berpotensi menjadi pemicu konflik domestik dalam rumah tangga.`,
  "Perencanaan Penyelesaian Permasalahan": `Guna mengatasi krisis ekonomi digital di Dusun Krambil, penyelesaian masalah difokuskan melalui kegiatan sosialisasi edukatif mengenai bahaya judi online (slot) dan pinjaman online (pinjol) yang dilaksanakan oleh tim KKN. Edukasi ini berfokus pada peningkatan literasi keuangan serta penekanan risiko finansial dari jebakan utang berbunga tinggi. Melalui sosialisasi ini, masyarakat khususnya kelompok usia produktif dan pemuda diberi pemahaman mengenai tata cara pencegahan kecanduan judi daring, bahaya kebocoran data pribadi, serta pentingnya pengelolaan keuangan keluarga secara sehat guna memutus rantai ketergantungan pada pinjol. 

Sementara itu, krisis sosial dan kesehatan akibat penyalahgunaan zat berbahaya ditangani melalui pelaksanaan sosialisasi bahaya minuman keras (miras) dan obat-obatan terlarang. Tim KKN memberikan penyuluhan komprehensif dari sudut pandang kesehatan, hukum, dan dampak sosial untuk membentengi generasi muda serta warga dari bahaya zat adiktif. Kegiatan ini bertujuan untuk mengedukasi warga mengenai kerusakan fisik dan mental yang ditimbulkan, sekaligus mendorong peran aktif orang tua dan masyarakat dalam mengawasi pergaulan remaja di lingkungan dusun. 

Selain permasalahan sosial dan ekonomi, keterbatasan pasokan air bersih di Dusun Krambil juga ditindaklanjuti melalui penyusunan proposal pengajuan bantuan sarana air bersih. Tim KKN berperan dalam membantu masyarakat dan perangkat padukuhan dalam menyusun dokumen proposal pengajuan bantuan air bersih kepada pihak terkait. Proposal tersebut diharapkan dapat menjadi sarana untuk menyampaikan kebutuhan masyarakat akan ketersediaan sarana air bersih serta mendukung upaya pemenuhan kebutuhan air bersih di Dusun Krambil. 

Penyusunan dan pengajuan proposal air bersih ini diharapkan dapat menjadi langkah awal dalam mendorong pemenuhan kebutuhan air bersih masyarakat secara lebih terencana dan berkelanjutan. Melalui proposal tersebut, permasalahan keterbatasan pasokan air bersih dapat didokumentasikan secara jelas sehingga dapat menjadi dasar bagi pihak terkait dalam memberikan dukungan atau bantuan sarana dan prasarana air bersih bagi masyarakat Dusun Krambil. 

Sebagai penutup rangkaian penyelesaian masalah, sosialisasi yang dilaksanakan diimbangi dengan penyerahan media edukasi visual seperti poster dan pamflet di lokasi-lokasi strategis dusun, serta penguatan sinergi bersama tokoh masyarakat dan Karang Taruna. Di sisi lain, penyelesaian permasalahan air bersih diperkuat melalui koordinasi dengan pemerintah dan pihak terkait dalam proses pengajuan proposal bantuan. Langkah ini diambil agar pemahaman yang telah disampaikan selama sosialisasi dapat terus tertanam, sekaligus mendorong penanganan berbagai permasalahan sosial, ekonomi, dan kebutuhan dasar masyarakat secara berkelanjutan.`,
  "Rencana Pengembangan": ``,
};

const GAMBAR_KRAMBIL: Partial<Record<string, string>> = {
  "Peta Akses": "/image/PetaAksesKrambil.png",
  "Peta Desa dan Dusun": "/image/PetaDusunKrambil.png",
};

const DOKUMENTASI_KRAMBIL: FotoDokumentasi[] = [
  { src: "/image/krambil/krambil 1.mp4", keterangan: "" },
  { src: "/image/krambil/krambil 2.mp4", keterangan: "" },
];

//Mendak
const PROFIL_MENDAK: Partial<Record<string, string>> = {
  "Potensi Umum": `Dusun Mendak merupakan salah satu wilayah yang berada di Kalurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul, dengan luas wilayah sekitar 385,3760 ha atau ±3,85 km². Secara administratif, Dusun Mendak terdiri atas 1 dusun/padukuhan, 1 RW (RW 07), dan 13 RT, dengan jumlah penduduk yang tercatat dalam 323 Kepala Keluarga (KK). Secara kewilayahan, bagian utara Mendak berada di kawasan tengah Kalurahan Girisekar dan berdekatan dengan padukuhan lain di bagian tengah/utara Girisekar. Bagian selatan berhubungan dengan kawasan padukuhan bagian tengah dan selatan Kalurahan Girisekar, sedangkan bagian timur mengarah ke wilayah timur Kalurahan Girisekar yang berbatasan dengan Kalurahan Jetis, Kapanewon Saptosari. Sementara itu, bagian barat berbatasan atau berhubungan dengan beberapa padukuhan lain dalam Kalurahan Girisekar, khususnya kawasan Blimbing, Waru, dan Sawah.

  Dari segi topografi, Dusun Mendak merupakan wilayah perbukitan yang termasuk dalam bentang alam Pegunungan Seribu (Gunung Sewu) di bagian selatan Kabupaten Gunungkidul. Kondisi geografisnya didominasi oleh kawasan perbukitan karst, yang ditandai dengan bukit-bukit kapur, lahan bergelombang, tegalan, kebun, pekarangan, serta kawasan hutan rakyat. Karakteristik wilayah tersebut turut memengaruhi pola penggunaan lahan, di mana kegiatan pertanian lebih banyak dilakukan pada lahan kering atau tegalan dibandingkan sawah beririgasi. Wilayah Mendak memiliki iklim tropis dengan pola musim hujan dan musim kemarau yang cukup jelas, sehingga kondisi pertanian juga sangat dipengaruhi oleh perubahan musim dan ketersediaan air.

  Kondisi tanah di Dusun Mendak dapat dikaitkan dengan karakteristik tanah kapur atau karst yang umum dijumpai di wilayah selatan Gunungkidul. Tingkat kesuburan tanah secara umum berada pada kategori rendah hingga sedang, sehingga produktivitas lahan pertanian sangat dipengaruhi oleh pengelolaan tanah, ketersediaan air, penggunaan bahan organik, serta kondisi musim. Karakteristik lahan yang berbatu dan relatif tipis menyebabkan kemampuan tanah dalam menyimpan air menjadi terbatas. Oleh karena itu, kondisi geografis, topografi, iklim, dan karakteristik tanah tersebut menjadi faktor penting yang memengaruhi kehidupan serta aktivitas masyarakat di Dusun Mendak, khususnya dalam pemanfaatan lahan dan kegiatan pertanian.`,
  "Sejarah Dusun": `**Asal-usul dan Perubahan Nama Desa**
  Kalurahan Girisekar pada mulanya bernama **Kelurahan Sawah**. Perubahan nama menjadi Girisekar dilakukan oleh Pemerintah Daerah, di mana seluruh desa di wilayah Kapanewon Panggang diberi awalan **"Giri"** (yang berarti gunung) karena letaknya yang berada di kawasan perbukitan, tepatnya di wilayah berbukit kapur Pegunungan Sewu. Girisekar sendiri terdiri dari 9 padukuhan, dan salah satu dusun yang paling dikenal luas hingga ke tingkat nasional adalah **Padukuhan Mendak**.
  
  **Tokoh Penting dalam Sejarah Desa**
  Sejarah dan identitas Padukuhan Mendak sangat identik dengan sosok Eyang Seyek, yang juga dikenal sebagai Kyai Panjala. Menurut cerita rakyat dan tradisi lisan setempat, Eyang Seyek merupakan putra dari Kiai Wonongso. Beliau menjadi sosok leluhur penting yang melatarbelakangi keberadaan warisan budaya paling berharga di padukuhan ini.
  
  **Peristiwa Penting yang Melatarbelakangi**
  Beberapa peristiwa bersejarah yang membentuk perkembangan dan tradisi di Padukuhan Mendak meliputi:
  
  1. **Penemuan Cupu Kyai Panjala**: Kisah ini berawal dari perjalanan Eyang Seyek saat pergi berkelana ke arah pantai selatan. Ketika sedang menjaring (njala) di laut, beliau menemukan guci-guci kecil yang kemudian dikenal sebagai Cupu Kyai Panjala. Pusaka ini terdiri dari tiga buah guci dengan ukuran berbeda yang melambangkan lapisan masyarakat: Semar Kinandu (guci terbesar, melambangkan penguasa/pejabat tinggi), Palang Kinantang (guci sedang, melambangkan masyarakat menengah), dan Kenthiwiri (guci terkecil, melambangkan rakyat kebanyakan).
  
  2. **Perpindahan Tempat Penyimpanan Pusaka (1957)**: Sebelum disimpan di Padukuhan Mendak, benda pusaka ini sempat berpindah-pindah tempat, seperti di Temu Ireng dan wilayah sekitar balai desa lama. Pusaka ini baru secara resmi menetap dan dirawat oleh ahli waris keturunan Trah Kyai Panjala di Padukuhan Mendak sejak tahun 1957
  
  3. **Tradisi Pembukaan Cupu Panjala**: Peristiwa pembukaan Cupu Panjala yang diadakan setahun sekali pada **Selasa Kliwon di bulan Jawa Sapar** menjadi peristiwa budaya yang sangat penting. Prosesi yang diawali dengan kenduri ini melibatkan pembukaan kain mori pembungkus guci lapis demi lapis menjelang tengah malam. Pola atau gambar yang muncul pada kain tersebut dipercaya oleh masyarakat sebagai pertanda atau gambaran peristiwa yang akan terjadi selama setahun ke depan. Tradisi ini terus dijaga lintas generasi dan selalu dipadati oleh ribuan pengunjung dari berbagai daerah.`,
  "Seni dan Budaya": `Padukuhan Mendak memiliki kekayaan tradisi, seni tradisional, serta kearifan lokal yang masih dijaga dengan sangat erat oleh masyarakatnya. Berikut adalah seni dan budaya khas yang terus dilestarikan di desa ini:

  1. Upacara Adat dan Ikon Budaya
Upacara Adat Pembukaan Cupu Kyai Panjala: Ini merupakan ikon kebudayaan paling utama dan sangat dinanti di Padukuhan Mendak. Pusaka berupa tiga guci kecil (Semar Kinandu, Palang Kinantang, dan Kenthiwiri) disimpan di dalam kotak kayu berusia ratusan tahun dan dibungkus lapis demi lapis kain mori putih. 
Prosesi Pembukaan Ritual ini diselenggarakan setahun sekali menjelang tengah malam hingga dini hari pada Selasa Kliwon di bulan Jawa Sapar. Prosesi sakral ini selalu diawali dengan kenduri bersama seluruh warga dusun. Ketika kain mori pembungkus pusaka dibuka satu per satu oleh ahli waris Trah Kyai Panjala (yang saat ini dipimpin oleh Juru Kunci Medi Suminarno), pola, gambar, atau simbol yang muncul pada kain tersebut dipercaya masyarakat sebagai ramalan atau gambaran peristiwa yang akan terjadi setahun ke depan. Setiap tahunnya, upacara ini menarik perhatian besar dan dipadati oleh ribuan pengunjung dari berbagai wilayah.

2. Kesenian Tradisional
Seni pertunjukan, khususnya tari, menjadi bagian penting dari pembinaan generasi muda dan kehidupan sosial masyarakat setempat. Di Padukuhan Mendak, terdapat beberapa kelompok seni tari aktif, di antaranya:
Sanggar Tari Sekar Nyentrik: Kelompok tari yang berlokasi di RT 07.
Ayo Njoged: Kelompok tari di Padukuhan Mendak yang rutin mengadakan latihan setiap hari Sabtu dan Minggu pukul 09.30 di Balai Dusun Mendak.
Tata Rias dan Kostum (Queen Art Studio): Pendukung kelestarian seni pertunjukan juga ditopang oleh UMKM lokal di RT 01 yang berfokus pada penyediaan jasa tata rias dan kostum tradisional untuk menunjang kegiatan seni budaya.

3. Kearifan Lokal
Semangat Gotong Royong: Kearifan lokal yang paling menonjol di desa ini adalah kuatnya budaya gotong royong. Seluruh warga dusun secara swadaya bahu-membahu dalam mempersiapkan kenduri dan segala keperluan upacara adat besar. 
Kebersamaan Ekonomi Perempuan: Semangat kebersamaan juga diwujudkan melalui kelompok perempuan dusun, seperti Desa Prima Sekar Maju, yang secara gotong royong memperkenalkan dan memasarkan aneka camilan tradisional buatan warga di Pasar Pasaran Jawa (Pahing dan Kliwon).`,
  "Sumber Daya Alam (SDA)": `**Lanskap Geografis dan Keindahan Alam**
Padukuhan Mendak terletak di kawasan Pegunungan Sewu yang berkarakteristik perbukitan kapur (karst). Berada di wilayah perbukitan Panggang, dusun ini menyuguhkan pemandangan alam khas pegunungan yang asri, dikelilingi oleh bentangan sawah dan ladang hijau yang dirawat erat oleh warganya.

**Pertanian**
Sektor pertanian merupakan sektor kehidupan yang paling utama bagi masyarakat Mendak, mengingat mayoritas warga di dusun ini bermata pencaharian sebagai petani. Secara regional di Kapanewon Panggang, tercatat sekitar 67% dari total luas wilayahnya dimanfaatkan sebagai ladang pertanian. Hasil bumi utama yang diproduksi oleh pertanian warga meliputi:
- Padi sawah
- Padi ladang
- Jagung

**Perkebunan**
Di area ladang kebun milik warga, komoditas perkebunan utama yang ditanam dan menjadi andalan pangan serta ekonomi lokal adalah **singkong**. 

**Peternakan**
Potensi alam di bidang pertanian ini diselingi dan ditopang secara berkelanjutan oleh sektor peternakan. Warga Padukuhan Mendak mengelola **UMKM peternakan rumahan secara turun-temurun** yang meliputi pemeliharaan:
- Sapi
- Kambing
- Ayam

**Sumber Daya Alam Lainnya**
Keberadaan sumber daya kayu di sekitar wilayah perbukitan dimanfaatkan secara produktif oleh warga sebagai bahan baku industri kreatif. Potensi ini melahirkan sektor usaha mikro berupa **pengrajin kayu mebel rumahan**, salah satunya yang berpusat di wilayah RT 11.`,
  "Sumber Daya Manusia (SDM)": `**Jumlah KK dan Penduduk**
Terdapat 323 KK Induk di Padukuhan Mendak. Secara keseluruhan, padukuhan ini memiliki total penduduk sebanyak 1.472 jiwa yang terdiri dari 727 laki-laki dan 745 perempuan. Wilayah administratif dusun ini terbagi menjadi 1 RW dan 13 RT.

**Mata Pencaharian Pokok**
Sebagian besar perekonomian warga bertumpu pada sektor pertanian, peternakan, dan usaha mikro mandiri, dengan rincian sebagai berikut:

- **Pertanian**: Sektor ini merupakan mata pencaharian utama bagi mayoritas warga Mendak. Komoditas utama pertanian meliputi padi sawah, padi ladang, jagung, serta singkong yang ditanam di ladang kebun warga.

- **Peternakan**: Ditopang oleh pengelolaan peternakan rumahan skala kecil secara turun-temurun, meliputi pemeliharaan sapi, kambing, dan ayam.

- **UMKM dan Industri Kreatif**: Warga aktif mengelola berbagai UMKM kuliner rumahan (seperti roti bakar di RT 6, es dawet jawa di RT 5, serta dimsum, pempek, nasi bakar ayam suwir, kue, nasi box, dan aneka snack di RT 4 dan RT 7). Selain itu, terdapat usaha jasa tata rias dan kostum (Queen Art Studio di RT 1) serta usaha pengrajin kayu mebel rumahan di RT 11. Ibu-ibu setempat juga terwadahi dalam kelompok usaha perempuan Desa Prima Sekar Maju yang bergotong-royong memasarkan produk camilan tradisional di hari pasaran Jawa (Pahing dan Kliwon).

**Tenaga Kerja dan Usia**: Padukuhan ini memiliki kelompok kepemudaan **Karang Taruna** yang aktif di setiap RT (seperti PERSADA, MUDA MUDI KRAMBILEGI, BANAGUNG, KEPEK BERSATU, GAPAR, dsb.). Mereka berperan aktif sebagai motor penggerak kegiatan sosial, olahraga, seni, dan gotong-royong, yang mengindikasikan adanya kelompok usia produktif yang dinamis di dusun.`,
  "Kelembagaan": `Struktur kelembagaan yang ada di Padukuhan Mendak, baik dari sektor pemerintahan, kemasyarakatan, adat, seni, hingga keagamaan, meliputi beberapa organisasi berikut:

  ** 1. Lembaga Pemerintahan Dusun**
Pemerintahan di tingkat Padukuhan Mendak dijalankan secara berjenjang oleh perangkat dusun dan pengurus lokal yang terdiri dari:
**Kepala Dukuh**: Agung Nuryono.
**Ketua RW 07**: Jumikan.
**Ketua RT**: Terbagi ke dalam 13 RT yang masing-masing dipimpin oleh Kiryono (RT 01), Wasikin (RT 02), Kuswanto (RT 03), Suyadi (RT 04), Parjono (RT 05), Hartono Marentika (RT 06), Sujono (RT 07), Supriyanto (RT 08), Purwanto (RT 09), Wasito (RT 10), Ismanto (RT 11), Minto Utomo (RT 12), dan Murdiyanto (RT 13).

**2. Lembaga Kemasyarakatan**
- **PKK (Pemberdayaan Kesejahteraan Keluarga)**: Dipimpin oleh Waryanti & Winarti Handayani. PKK di Mendak berperan aktif dalam membina kesejahteraan keluarga dan terbuka dalam berkolaborasi untuk kegiatan edukatif, seperti pelatihan pembuatan spray repelan anti nyamuk bersama tim KKN.
- **Karang Taruna**: Menjadi wadah pembinaan dan pengembangan generasi muda di tingkat dusun dan RT yang aktif bergerak dalam bidang sosial, olahraga, seni, serta gotong royong warga. Organisasi kepemudaan ini terbagi menjadi:
- **Karang Taruna Induk**: Karang Taruna Padukuhan Mendak.
- **Unit Karang Taruna Tingkat RT**: PERSADA (RT 01 & RT 02), MUDA MUDI KRAMBILEGI (RT 03), BANAGUNG 04 (RT 04), KEPEK BERSATU (RT 05), PEMPUCU 06 (RT 06), BANGKID 07 (RT 07), CEMBROK (RT 08), PANCOLO MUDA (RT 09), MUDA MUDI 10 (RT 10), GAPAR (RT 11), KAYU BALUNG MUDA (RT 12), dan TIGA BELAS MAJU (RT 13).
- **Kelompok Usaha Perempuan (Desa Prima Sekar Maju)**: Kelompok pemberdayaan ekonomi perempuan di tingkat kalurahan yang secara berkala bergotong royong menjajakan aneka kuliner tradisional produksi warga di Pasar Njowa pada hari pasaran Pahing dan Kliwon.

**3. Lembaga Adat**
Kelembagaan adat di Padukuhan Mendak memiliki peran sangat vital karena bertugas merawat pusaka keramat yang menjadi ikon kebudayaan dusun:
**- Juru Kunci Cupu Kyai Panjala**: Diemban oleh Medi Suminarno.
**- Trah Kyai Panjala**: Keluarga ahli waris keturunan Kyai Panjala yang secara turun-temurun bertanggung jawab penuh dalam menjaga, merawat, dan memimpin prosesi ritual pembukaan kain mori pembungkus pusaka tiga guci setiap tahunnya sejak menetap di Mendak pada tahun 1957.

**4. Kelompok Seni Budaya**
Pembinaan kesenian tari tradisional di dusun ini diwadahi oleh beberapa kelompok aktif, yaitu:
- **Sanggar Tari Sekar Nyentrik**: Berlokasi di wilayah RT 07.
- **Ayo Njoged**: Kelompok tari yang rutin menggelar latihan bersama di Balai Dusun Mendak setiap Sabtu dan Minggu pagi.`,
  "Prasarana dan Sarana": `**Sarana Pemerintahan, Umum, dan Sosial**
**Balai Dusun Mendak**: Dusun ini memiliki sebuah Balai Dusun yang aktif digunakan untuk kegiatan pertemuan warga serta menjadi tempat latihan rutin kelompok seni tari "Ayo Njoged" setiap akhir pekan.
**Rumah Penyimpanan Pusaka**: Rumah milik warga keturunan ahli waris Trah Kyai Panjala berfungsi sebagai pusat kegiatan upacara adat tahunan. Mengingat upacara ini dihadiri oleh ribuan pengunjung, area sekitar rumah ini biasanya dilengkapi dengan prasarana penunjang berupa tenda-tenda tambahan.
**Pasar Njowa**: Sarana ekonomi berupa pasar lokal tempat warga, khususnya kelompok perempuan **"Desa Prima Sekar Maju"**, membuka lapak untuk menjual dan memperkenalkan produk camilan tradisional pada hari pasaran Pahing dan Kliwon.

**Transportasi**
**Aksesibilitas Geografis**: Secara prasarana wilayah, Girisekar berjarak sekitar 8 km dari pusat Kapanewon Panggang dan merupakan salah satu wilayah terjauh dari ibu kota Kabupaten Gunungkidul di Wonosari.

**Komunikasi dan Teknologi**
**Infrastruktur Digital**: Dusun Mendak sudah memiliki profil digital untuk mempromosikan wilayahnya. Dusun ini juga aktif menggunakan media sosial untuk sarana komunikasi publik dan dokumentasi kegiatan warga melalui akun resmi seperti **@kim_padukuhan_mendak.**
**Pengembangan Kapasitas Komunikasi**: Upaya pengembangan sarana digital dan komunikasi warga dilakukan melalui program KKN, termasuk sosialisasi risiko digital serta pendampingan UMKM lokal untuk pendaftaran Google Maps agar usaha warga lebih mudah ditemukan secara daring.`,
  "Permasalahan yang Dihadapi": `Berdasarkan hasil asesmen yang dilakukan, terdapat beberapa permasalahan dan tantangan utama yang dihadapi oleh masyarakat Padukuhan Mendak:

  1. **Tantangan Geografis dan Keterbatasan Data Administratif**
**Aksesibilitas Wilayah**: Lokasi desa secara geografis tergolong terpencil, terletak sekitar 8 km dari pusat Kapanewon Panggang dan merupakan salah satu desa terjauh dari ibu kota Kabupaten Gunungkidul di Wonosari.
**Kesenjangan Data Publik**: Data administratif spesifik yang sangat penting untuk perencanaan pembangunan—seperti jumlah KK aktual, luas wilayah, dan batas-batas wilayah dusun—belum tersedia secara lengkap pada sumber informasi publik.

2. **Kendala Pengembangan Ekonomi UMKM**
- **Branding dan Pemasaran Digital**: Meskipun memiliki banyak UMKM kuliner dan kerajinan rumahan potensial, para pelaku usaha lokal masih menghadapi kendala dalam hal kerapian branding, strategi pemasaran, serta pemanfaatan teknologi navigasi digital (seperti Google Maps) agar produk mereka dapat dikenal lebih luas oleh pasar luar.

3. **Kerentanan Sosial, Pendidikan, dan Keselamatan**
- **Keamanan Digital**: Terdapat kebutuhan mendesak untuk meningkatkan kesadaran warga dalam menghadapi berbagai risiko keamanan di era digital.
- **Pola Asuh Anak (Parenting)**: Orang tua di desa masih memerlukan edukasi dan peningkatan kesadaran mengenai metode pengasuhan anak yang cerdas untuk mendukung tumbuh kembang anak secara optimal.
- **Keselamatan Transportasi**: Adanya isu keselamatan di jalan raya, terutama rendahnya kesadaran dan pemahaman anak-anak mengenai aturan keselamatan berkendara yang aman.
- **Kemampuan Komunikasi Publik**: Masih minimnya kapasitas dan keterampilan warga lokal dalam hal berbicara di depan umum serta pembawa acara (MC) untuk menunjang kegiatan-kegiatan formal di tingkat kalurahan.

4. **Masalah Hukum dan Legalitas**
- **Pemahaman Hukum Pertanahan**: Masyarakat masih memiliki keterbatasan pemahaman mengenai hak-hak atas tanah serta tata cara penyusunan draft perjanjian formal yang sah secara hukum.

5. **Kesehatan Lingkungan**
- **Kesehatan Preventif**: Kebutuhan akan perlindungan kesehatan keluarga secara mandiri dari penyakit akibat gigitan nyamuk, yang mendorong pentingnya pelatihan pembuatan produk proteksi (spray anti nyamuk) dengan memanfaatkan bahan alami lokal seperti sereh.`,
  "Perencanaan Penyelesaian Permasalahan": `Berikut adalah rencana penyelesaian sistematis untuk mengatasi berbagai permasalahan di Padukuhan Mendak, yang dikaitkan langsung dengan **program kerja KKN unit 162** yang telah dilaksanakan di desa:

  1. **Mengatasi Keterbatasan Data dan Aksesibilitas Wilayah**
**Masalah**: Lokasi geografis dusun yang tergolong terpencil dari ibu kota kabupaten, serta masih minimnya ketersediaan data administratif spesifik dusun yang dapat diakses oleh publik.
**Solusi melalui Program KKN**:
Pengumpulan Data Lapangan: Tim KKN mengumpulkan data demografis riil dari Kepala Dukuh dan Kalurahan Girisekar untuk melengkapi profil serta inventarisasi data dusun yang belum tersedia secara daring.
Pemberdayaan Navigasi Digital: Melalui program KKN Manajemen, dilakukan pendampingan digital untuk mendaftarkan dan mengoptimalkan titik lokasi UMKM warga melalui strategi Google Maps. Langkah ini membantu membuka isolasi geografis dusun dengan mempermudah pencarian lokasi usaha warga di peta digital oleh masyarakat luas.

2. **Mengatasi Kendala Pemasaran dan Branding UMKM Lokal**
**Masalah**: Banyaknya UMKM kuliner rumahan (seperti roti bakar, es dawet, dimsum, pempek, nasi bakar, kue, hingga pengrajin mebel) yang belum optimal dalam hal identitas visual produk (branding) dan jangkauan pemasaran.
**Solusi melalui Program KKN**:
Program KKN Manajemen memberikan pendampingan langsung untuk merapikan branding dan strategi pemasaran digital pelaku UMKM. Upaya ini memperkuat daya saing produk lokal, sehingga mendukung usaha kelompok perempuan seperti Desa Prima Sekar Maju yang bergotong-royong menjajakan camilan tradisional di pasar lokal.

3. **Mengatasi Kerentanan Sosial, Pendidikan, dan Isu Keselamatan**
**Masalah**: Munculnya tantangan sosial baru seiring perkembangan zaman, seperti kerentanan keamanan digital, tantangan pola asuh anak, rendahnya kesadaran berkendara anak-anak, dan keterbatasan kemampuan komunikasi formal warga.
**Solusi melalui Program KKN**:
Menyelenggarakan penyuluhan "Meningkatkan Kesadaran Masyarakat dalam Menghadapi Risiko Digital" guna membekali warga agar lebih bijak dan aman dalam menggunakan teknologi internet.
melaksanakan penyuluhan "Smart Parenting" bagi orang tua dan anak untuk menciptakan keharmonisan keluarga serta mendukung tumbuh kembang anak secara cerdas.
mengadakan edukasi “keselamatan berkendara bagi anak-anak” demi menanamkan kedisiplinan dan pemahaman aturan lalu lintas sejak dini.
menggelar “Pelatihan Public Speaking dan MC” di tingkat Kalurahan Girisekar guna meningkatkan keterampilan berbicara di depan umum bagi perangkat desa dan kader dusun.

4. **Menyelesaikan Minimnya Pemahaman Hukum Pertanahan dan Legalitas**
**Masalah**: Keterbatasan pemahaman warga terkait kepemilikan hak atas tanah serta pentingnya kekuatan hukum dalam dokumen atau surat perjanjian tertulis.
**Solusi melalui Program KKN**:
menyelenggarakan edukasi dan pelatihan tentang ”Hak atas Tanah dan pembuatan Draft Perjanjian”. Program ini membekali warga dengan pengetahuan dasar hukum pertanahan serta keterampilan menyusun surat perjanjian kerja sama yang sah secara hukum demi menghindari potensi konflik di kemudian hari.

5. **Mengatasi Ancaman Kesehatan Lingkungan**
**Masalah**: Perlunya perlindungan kesehatan preventif bagi keluarga dari gangguan gigitan nyamuk pembawa penyakit.
**Solusi melalui Program KKN**:
pelatihan langsung pembuatan spray repelan anti-nyamuk berbahan alami sereh. Solusi praktis ini memanfaatkan komoditas tanaman lokal yang mudah didapatkan sekaligus aman bagi kesehatan keluarga.

6. **Mempererat Solidaritas Pemuda dan Hubungan Sosial Dusun**
**Masalah**: Pentingnya mengaktifkan kembali peran serta pemuda di masing-masing RT pascapandemi agar terus bersinergi dalam kegiatan gotong-royong.
**Solusi melalui Program KKN**:
Berkolaborasi langsung dengan pemuda GAPAR di RT 11 Tepas untuk mempersiapkan dan menyelenggarakan Lomba Kemerdekaan 17 Agustus. Aktivitas ini sukses membangun kembali kekompakan pemuda serta mempererat kerukunan antarwarga dusun.`,
  "Rencana Pengembangan":``,
};

const GAMBAR_MENDAK: Partial<Record<string, string>> = {
  "Peta Akses": "/image/PetaAksesMendak.png",
  "Peta Desa dan Dusun": "/image/PetaDusunMendak.png",
};

const DOKUMENTASI_MENDAK: FotoDokumentasi[] = [
  { src: "/image/mendak/Pembukaan Cupu Panjolo.mp4", keterangan: "Pembukaan Cupu Panjolo" },
  { src: "/image/mendak/Rutinitas para peternak.mp4", keterangan: "Rutinitas Para Peternak" },
  { src: "/image/mendak/Video Profil Desa Mendak.mp4", keterangan: "Video Profil Desa Mendak" },
];

//Pijenan
const PROFIL_PIJENAN: Partial<Record<string, string>> = {
  "Potensi Umum": `Padukuhan Pijenan merupakan salah satu dari 9 padukuhan yang berada di wilayah Desa/Kalurahan Girisekar, Kapanewon Panggang, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta. Padukuhan ini membawahi 1 Rukun Warga (RW 008) dan 8 Rukun Tetangga (RT 01 s.d. RT 08), dan saat ini dipimpin oleh Bapak Hermawan selaku Dukuh Pijenan yang menjabat sejak tahun 2022.

  Berdasarkan data monografi padukuhan, luas wilayah Padukuhan Pijenan tercatat sekitar 81,33 ha, dengan batas wilayah sebelah utara berbatasan dengan Dusun Jeruken, sebelah selatan dengan Dusun Cekel, sebelah barat dengan kawasan Hutan Negara, dan sebelah timur dengan Karang Duet. Dari sisi orbitrasi, jarak Padukuhan Pijenan dari pusat pemerintahan Desa Girisekar sekitar 2,8 Km, dari pusat pemerintahan Kapanewon Panggang sekitar 10 Km, dari Ibukota Kabupaten Gunungkidul (Wonosari) sekitar 23 Km, dan dari Ibukota Provinsi DIY sekitar 38 Km.

  Dari sisi pertanahan, luas tanah pekarangan di Padukuhan Pijenan tercatat sekitar 19,18 ha dan luas tanah ladang sekitar 62,15 ha, dengan total tanah bersertifikat seluas kurang lebih 34.158 ha (data papan monografi). Kondisi tanahnya berbatu padas, khas kawasan perbukitan karst Gunungkidul, sehingga sebagian besar warga menggantungkan mata pencaharian pada pertanian lahan kering dan peternakan.`,
  "Sejarah Dusun": `Padukuhan Pijenan merupakan bagian dari Desa Girisekar yang sebelumnya bernama Kelurahan Sawah, sebelum diubah menjadi "Girisekar" oleh Pemerintah Daerah, sejalan dengan penamaan desa-desa lain di Kapanewon Panggang yang diberi awalan "Giri". Catatan sejarah yang lebih spesifik mengenai asal-usul nama dan perkembangan Padukuhan Pijenan sendiri belum ditemukan sumbernya secara tertulis, sehingga informasi ini perlu digali lebih lanjut melalui wawancara dengan sesepuh maupun tokoh masyarakat setempat pada tahap observasi lapangan berikutnya.`,
  "Seni dan Budaya": `Padukuhan Pijenan memiliki beragam kelompok kesenian yang masih aktif hingga saat ini, yaitu kelompok Seni Tari, Gejog Lesung, Thek-Thek, Sholawatan, dan Hadroh, dengan masing-masing kelompok berjumlah 1 grup. Keberadaan kelompok-kelompok kesenian ini menunjukkan bahwa nilai-nilai kearifan lokal dan tradisi kesenian rakyat masih terus dilestarikan oleh warga Padukuhan Pijenan, sejalan dengan status Desa Girisekar sebagai Desa Budaya.`,
  "Sumber Daya Alam (SDA)": `Potensi sumber daya alam Padukuhan Pijenan didominasi oleh sektor pertanian lahan kering dan tanaman keras/kehutanan, sejalan dengan karakter tanah berbatu padas khas kawasan karst Gunungkidul. Berikut data jumlah tanaman keras yang tercatat di Padukuhan Pijenan:`,
  "Sumber Daya Manusia (SDM)": `Berdasarkan data monografi padukuhan, jumlah penduduk Padukuhan Pijenan tercatat sebanyak 445 jiwa yang tergabung dalam 157 Kepala Keluarga (KK), dengan komposisi 226 jiwa laki-laki (50,79%) dan 219 jiwa perempuan (49,21%). Dari sisi kesejahteraan, jumlah penduduk miskin menurut standar BPS tercatat sebanyak 195 jiwa atau 67 KK.

  Dilihat dari komposisi usia, penduduk usia balita tercatat 23 jiwa, usia 6-16 tahun sebanyak 54 jiwa, usia 17-30 tahun sebanyak 95 jiwa, usia 31-60 tahun sebanyak 150 jiwa, dan usia 61 tahun ke atas sebanyak 123 jiwa. Adapun mutasi penduduk selama periode pencatatan meliputi 4 orang pindah, 9 orang datang, 7 kelahiran, dan 13 kematian.

  Dari sisi agama, seluruh penduduk Padukuhan Pijenan yang tercatat beragama Islam, yaitu sebanyak 445 orang (100%), tanpa ada penduduk yang tercatat menganut agama atau kepercayaan lain.

  Tingkat pendidikan penduduk Padukuhan Pijenan tercatat sebagai berikut: tidak sekolah/belum sekolah 53 orang, PAUD/TK 24 orang, SD/MI 159 orang, SMP/MTs 139 orang, SMA/SMK 62 orang, Akademi/D1-D3 3 orang, Sarjana S1 4 orang, dan Sarjana S2 1 orang. Komposisi ini menunjukkan bahwa mayoritas penduduk menempuh pendidikan hingga jenjang SD dan SMP.

  Sementara itu, dari sisi mata pencaharian, penduduk Padukuhan Pijenan didominasi oleh petani sebanyak 191 orang, disusul wiraswasta/pedagang 65 orang, buruh 51 orang, pegawai swasta 34 orang, tukang 10 orang, pegawai honorer 3 orang, PNS 2 orang, perangkat desa 1 orang, TNI/Polri 1 orang, dan pensiunan 6 orang, sedangkan penduduk yang tidak bekerja atau termasuk kategori lain-lain tercatat sebanyak 131 orang.`,
  "Kelembagaan": `**1. Pemerintahan Padukuhan**
  Susunan personil perangkat Padukuhan Pijenan yang tercatat pada tahun 2024 adalah sebagai berikut:`,
  "Peta Akses": ``,
  "Peta Desa dan Dusun": ``,
  "Prasarana dan Sarana": `Padukuhan Pijenan memiliki Balai Padukuhan dengan status bangunan permanen, 1 lapangan voli, dan 2 area wana desa. Dari sisi sarana kesehatan, tersedia 1 unit Posyandu, sedangkan dari sisi pendidikan tersedia 1 gedung PAUD dan 1 gedung TK. Sarana peribadahan yang tersedia meliputi 1 masjid dan 2 mushola, yang mendukung aktivitas keagamaan warga yang seluruhnya beragama Islam.`,
  "Permasalahan yang Dihadapi": `Berdasarkan hasil observasi dan wawancara dengan Dukuh Pijenan serta induk semang posko, ditemukan sejumlah permasalahan yang dihadapi warga Padukuhan Pijenan sebagai berikut:`,
  "Perencanaan Penyelesaian Permasalahan": `Mengingat air bersih merupakan kendala paling mendesak yang dihadapi warga Padukuhan Pijenan, perencanaan penyelesaian permasalahan diprioritaskan pada bidang tersebut, dengan langkah-langkah sebagai berikut:`,
  "Rencana Pengembangan": `Rencana pengembangan disusun secara bertahap agar permasalahan air bersih di Padukuhan Pijenan dapat tertangani baik dalam jangka pendek maupun jangka panjang, sebagai berikut:`,
};

const TABEL_PIJENAN: Partial<Record<string, TabelProfil>> = {
  "Permasalahan yang Dihadapi": {
    kolom: ["Bidang", "Permasalahan/Kendala"],
    baris: [
      [
        "Air Bersih",
        "Pijenan termasuk salah satu dari 3 dusun (bersama Krambil dan Jeruken) yang belum terjangkau jaringan PDAM saat musim kemarau, sehingga warga harus membeli air (per tangki Rp150.000 setara 5 kubik dan per kubik Rp12.000 dari PDAM). Tetapi, masyarakat mengandalkan pembelian air per tangki Rp150.000,00 karena air dari PDAM terkadang tidak sampai hingga Pijenan.",
      ],
    ],
  },
  "Perencanaan Penyelesaian Permasalahan": {
    kolom: ["No", "Langkah Penyelesaian"],
    baris: [
      [
        1,
        "Berkoordinasi dengan Dukuh Pijenan dan tokoh masyarakat untuk memetakan titik-titik atau RT yang paling membutuhkan bantuan air bersih.",
      ],
      [
        2,
        "Menyelenggarakan program donasi/droping air bersih bekerja sama dengan donatur maupun pihak luar, khususnya pada puncak musim kemarau (telah direncanakan pelaksanaannya pada 17 Agustus 2026).",
      ],
    ],
  },
  "Rencana Pengembangan": {
    kolom: ["Jangka Waktu", "Rencana Pengembangan"],
    baris: [
      [
        "Jangka Pendek",
        "Pelaksanaan kegiatan donasi air bersih pada 17 Agustus 2026 serta sosialisasi hemat air kepada warga Padukuhan Pijenan.",
      ],
    ],
  },
  "Sumber Daya Alam (SDA)": {
    kolom: ["No", "Jenis Tanaman", "Jumlah (Batang)"],
    baris: [
      [1, "Jati", "12.356"],
      [2, "Mahoni", "3.603"],
      [3, "Sono Keling", "157"],
      [4, "Akasia", "11.302"],
      [5, "Besi", "3.900"],
      [6, "Lamtoro", "9.350"],
      [7, "Klengkeng", "11"],
      [8, "Kelapa", "7.312"],
      [9, "Melinjo", "35"],
      [10, "Lainnya", "16"],
    ],
  },
  Kelembagaan: {
    kolom: ["No", "Nama", "Jabatan", "Pendidikan", "Masa Jabatan"],
    baris: [
      [1, "Hermawan", "Dukuh", "SLTA", "2 Th"],
      [2, "Tumino", "Ketua RW 008", "SLTA", "1 Th"],
      [3, "Supriyono", "Ketua RT 01", "SLTA", "20 Th"],
      [4, "Sulardi", "Ketua RT 02", "SLTP", "20 Th"],
      [5, "Sunardi", "Ketua RT 03", "SLTP", "4 Th"],
      [6, "Wasir", "Ketua RT 04", "SLTP", "12 Th"],
      [7, "Warsiyanto", "Ketua RT 05", "SLTP", "1 Th"],
      [8, "Wahadi", "Ketua RT 06", "SLTP", "7 Th"],
      [9, "Tugiyat", "Ketua RT 07", "SLTP", "3 Th"],
      [10, "Punadi", "Ketua RT 08", "SLTP", "25 Th"],
    ],
  },
};

const TEKS_SETELAH_TABEL_PIJENAN: Partial<Record<string, string>> = {
  "Sumber Daya Alam (SDA)": `Selain tanaman keras, sektor peternakan juga menjadi mata pencaharian tambahan warga, dengan populasi ternak yang tercatat meliputi sapi sebanyak 79 ekor, kambing sebanyak 197 ekor, dan ayam sebanyak 595 ekor.`,
  Kelembagaan: `2. **Lembaga Kemasyarakatan Padukuhan Pijenan**
  Kelembagaan Padukuhan Pijenan diketuai oleh Tri Haryono, dengan Fauzi Prihanta sebagai Sekretaris dan Yatemi sebagai Bendahara, didukung oleh 12 seksi bidang yang menangani berbagai urusan kemasyarakatan, dengan susunan sebagai berikut:`,
};

const TABEL2_PIJENAN: Partial<Record<string, TabelProfil>> = {
  Kelembagaan: {
    kolom: ["No", "Nama", "Jabatan/Bidang", "Pendidikan", "Masa Jabatan"],
    baris: [
      [1, "Tri Haryono", "Ketua", "SLTP", "2 Th"],
      [2, "Fauzi Prihanta", "Sekretaris", "S1", "2 Th"],
      [3, "Yatemi", "Bendahara", "SLTA", "2 Th"],
      [4, "Andang W.", "Perekonomian", "S1", "2 Th"],
      [5, "Suyanto", "Kesejahteraan", "SLTP", "2 Th"],
      [6, "Sutartiningsih", "Pemberdayaan Perempuan", "SLTA", "2 Th"],
      [7, "Rohadi", "Pemuda dan Olahraga", "SLTA", "2 Th"],
      [8, "Hadi Susanto", "Kesenian", "SLTP", "2 Th"],
      [9, "Zukri H.P.", "Agama", "SLTP", "2 Th"],
      [10, "Andang W.", "Pendidikan", "S1", "2 Th"],
      [11, "Tri Joko", "Kesehatan", "SLTA", "2 Th"],
      [12, "Ari C.P.", "Keamanan dan Ketertiban", "SLTA", "2 Th"],
      [13, "Arif Tri W.", "Lingkungan Hidup", "SLTA", "2 Th"],
      [14, "Sutardi", "Pertanian", "SLTA", "2 Th"],
      [15, "Muh. Nurhadi", "Peternakan", "SLTP", "2 Th"],
    ],
  },
};

const TEKS_SETELAH_TABEL2_PIJENAN: Partial<Record<string, string>> = {
  Kelembagaan: `Secara keseluruhan, kelembagaan padukuhan ini beranggotakan 29 orang dengan 1 kegiatan rutin per bulan.

 **a. PKK Padukuhan**
PKK Padukuhan Pijenan memiliki 10 orang pengurus dan 5 orang anggota, dengan 1 kegiatan rutin per bulan, dana yang dikelola sekitar Rp40.000,00, serta 4 buku administrasi yang digunakan untuk pencatatan kegiatan.

**b. Karang Taruna**
Karang Taruna Padukuhan Pijenan memiliki 7 orang pengurus dan 60 orang anggota, dengan 1 kegiatan rutin per bulan dan dana yang dikelola sebesar Rp5.484.000,00.`,
};

const DOKUMENTASI_PIJENAN: FotoDokumentasi[] = [
  { src: "/image/pijenan/a3c42f1d-a537-4845-a365-84ca5f49b64c.mp4", keterangan: "" },
  { src: "/image/pijenan/UMKM Bakso.mp4", keterangan: "UMKM Bakso" },
];

export const padukuhanList: Padukuhan[] = [
  { slug: "blimbing", nama: "Blimbing", luasWilayah: 2.115, jumlahKk: 173, jumlahRt: 6, jumlahRw: 1, dokumentasi: DOKUMENTASI_BLIMBING, potensi: [], profil: buatProfilDusun(PROFIL_BLIMBING, GAMBAR_BLIMBING, TABEL_BLIMBING, TEKS_SETELAH_TABEL_BLIMBING) },
  { slug: "mendak", nama: "Mendak", luasWilayah: 385.376, jumlahKk: 323, jumlahRt: 13, jumlahRw: 1, dokumentasi: DOKUMENTASI_MENDAK, potensi: [], profil: buatProfilDusun(PROFIL_MENDAK, GAMBAR_MENDAK) },
  { slug: "krambil", nama: "Krambil", luasWilayah: 122.2805, jumlahKk: 152, jumlahRt: 6, jumlahRw: 1, dokumentasi: DOKUMENTASI_KRAMBIL, potensi: [], profil: buatProfilDusun(PROFIL_KRAMBIL, GAMBAR_KRAMBIL) },
  { slug: "jerukan", nama: "Jeruken", luasWilayah: 16.66, jumlahKk: 141, jumlahRt: 6, jumlahRw: 1, dokumentasi: DOKUMENTASI_JERUKAN, potensi: [], profil: buatProfilDusun(PROFIL_JERUKAN, GAMBAR_JERUKAN) },
  { slug: "bali", nama: "Bali", luasWilayah: 224.74, jumlahKk: 214, jumlahRt: 9, jumlahRw: 1, dokumentasi: DOKUMENTASI_BALI, potensi: [], profil: buatProfilDusun(PROFIL_BALI, GAMBAR_BALI) },
  { slug: "pijenan", nama: "Pijenan", luasWilayah: 81.33, jumlahKk: 157, jumlahRt: 8, jumlahRw: 1, dokumentasi: DOKUMENTASI_PIJENAN, potensi: [], profil: buatProfilDusun(PROFIL_PIJENAN, {}, TABEL_PIJENAN, TEKS_SETELAH_TABEL_PIJENAN, TABEL2_PIJENAN, TEKS_SETELAH_TABEL2_PIJENAN) },
];
