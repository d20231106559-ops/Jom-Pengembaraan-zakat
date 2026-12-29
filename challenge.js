// ==========================================
// PENGEMBARAAN ZAKAT - SISTEM 29 CABARAN (FULL)
// Kod ringkas: 1 hingga 29 (ikut peta board game)
// Watak: Cikgu Ahmad, Dr. Nur, Encik Ismail, Si Bakhil
// ==========================================

// ===================================
// 1. SENARAI FAIL AUDIO (.MP3) & GAMBAR
// ===================================

   const AUDIO_FILES = {
    watak_ahmad:    "../audio/cikguahmad.mp3",
    watak_nur:      "../audio/drnur.mp3",
    watak_ismail:   "../audio/encikismail.mp3",
    watak_bakhil:   "../audio/sibakhil.mp3",

    bgm:            "../audio/quizislamic.mp3",

    semangat_cikgu: "../audio/semangatcikgu.mp3",
    semangat_drnur: "../audio/semangatdrnur.mp3",
    semangat_amil:  "../audio/semangatamil.mp3",
    gelak_bakhil:   "../audio/gelaksibakhil.mp3",

    win_sound:      "../audio/winsound.mp3",
    jawapan_betul:  "../audio/jawapanbetul.mp3",
    lose_sound:     "../audio/losesound.mp3",
    jawapan_salah:  "../audio/jawapansalah.mp3"
};

const GAMBAR_WATAK = {
    "Cikgu Ahmad":  "../images/cikgu.jpg",
    "Dr. Nur":      "../images/pensyarah.jpg",
    "Encik Ismail": "../images/amil.jpg",
    "Si Bakhil":    "../images/si-bakhil.jpg"
};

let audioAktif = true;
let audioSuaraSemasa = null;
let bgmAudio = null;

// ===================================
// 2. SISTEM AUDIO PENGEMBARAAN ZAKAT
// ===================================
function mulakanBGM() {
    if (!audioAktif) return;
    if (!bgmAudio) {
        bgmAudio = new Audio(AUDIO_FILES.bgm);
        bgmAudio.loop = true;
        bgmAudio.volume = 0.12; // Perlahan, sayup-sayup sahaja
    }
    bgmAudio.play().catch(() => {
        // Browser kadangkala sekat autoplay sehingga pengguna klik skrin
        document.addEventListener("click", () => {
            if (audioAktif && bgmAudio && bgmAudio.paused) {
                bgmAudio.play().catch(() => {});
            }
        }, { once: true });
    });
}

function toggleAudio() {
    audioAktif = !audioAktif;
    const butang = document.getElementById("audioButton");
    if (butang) {
        butang.textContent = audioAktif
            ? "🔊 Audio Aktif"
            : "🔇 Audio Dimatikan";
    }

    if (audioAktif) {
        mulakanBGM();
    } else {
        if (bgmAudio) bgmAudio.pause();
        if (audioSuaraSemasa) {
            audioSuaraSemasa.pause();
            audioSuaraSemasa.currentTime = 0;
        }
    }
}

// Mainkan fail suara (berhentikan suara lama supaya tak bertindih)
function mainkanSuara(kunciAudio) {
    if (!audioAktif) return;
    const path = AUDIO_FILES[kunciAudio];
    if (!path) return;

    if (audioSuaraSemasa) {
        audioSuaraSemasa.pause();
        audioSuaraSemasa.currentTime = 0;
    }

    audioSuaraSemasa = new Audio(path);
    audioSuaraSemasa.volume = 1.0;
    audioSuaraSemasa.play().catch(err => console.warn("Audio tak dapat dimainkan:", path, err));
}

// Mainkan bunyi pendek / SFX (tidak mengganggu BGM)
function mainkanSFX(kunciAudio, volume = 0.8) {
    if (!audioAktif) return;
    const path = AUDIO_FILES[kunciAudio];
    if (!path) return;

    const sfx = new Audio(path);
    sfx.volume = volume;
    sfx.play().catch(err => console.warn("SFX tak dapat dimainkan:", path, err));
}

// Fungsi untuk butang "Dengar Suara" di halaman Kenali Watak-Watak
function mainkanSuaraWatak(kunciWatak) {
    audioAktif = true;
    mainkanSuara(kunciWatak);
}

// Mainkan audio kata-kata semangat mengikut zon / watak soalan
function mainkanSemangatZon(cabaran) {
    if (!audioAktif || !cabaran) return;
    if (cabaran.watak === "Si Bakhil") {
        mainkanSuara("gelak_bakhil");
    } else if (cabaran.zon.includes("Tadika") || cabaran.zon.includes("Sekolah")) {
        mainkanSuara("semangat_cikgu");
    } else if (cabaran.zon.includes("Universiti")) {
        mainkanSuara("semangat_drnur");
    } else if (cabaran.zon.includes("Tempat Kerja")) {
        mainkanSuara("semangat_amil");
    }
}

// Fungsi bantu untuk bina elemen <img> segi empat sama (square) yang kemas
function paparGambarWatak(elemenId, namaWatak, saiz = "90px") {
    const el = document.getElementById(elemenId);
    if (!el) return;
    const src = GAMBAR_WATAK[namaWatak] || "images/cikgu.png";
    el.innerHTML = `<img src="${src}" alt="${namaWatak}" style="width:${saiz}; height:${saiz}; object-fit:cover; border-radius:14px; border:3px solid #1b6e44; box-shadow:0 4px 10px rgba(0,0,0,0.18); display:block; margin:0 auto;">`;
}

// ==========================================
// SENARAI 29 CABARAN (KOD 1 - 29, IKUT SITUASI ZON)
// ==========================================

const senaraiCabaran = [
    // ==========================================
    // ZON 1: TADIKA (BATU 1 - 7)
    // ==========================================
    {
        kod: "1", zon: "Zon Tadika", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Di Tadika, cikgu menunjukkan sebuah peti harta dan bertanya: Apakah maksud zakat dari segi bahasa?",
        pilihan: ["Subur, suci, berkat dan berkembang", "Simpan, jimat dan kumpul", "Beri, pinjam dan pulang", "Kaya, mewah dan berkuasa"],
        jawapan: ["A"],
        penerangan: "Dari segi bahasa, zakat bermaksud subur, suci, berkat dan berkembang.",
        dialog: "Selamat datang di hadapan Tadika! Hari pertama belajar, mari dengar soalan mudah daripada cikgu.",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "2", zon: "Zon Tadika", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Semasa waktu bercerita di Tadika, Amir bertanya kepada ayahnya: Apakah hukum menunaikan zakat bagi orang Islam yang memenuhi syarat?",
        pilihan: ["Sunat", "Harus", "Wajib", "Makruh"],
        jawapan: ["C"],
        penerangan: "Hukum menunaikan zakat ialah wajib apabila memenuhi syarat yang ditetapkan syarak.",
        dialog: "Bagus! Ingat, zakat ialah salah satu rukun Islam yang sangat penting sejak kecil lagi.",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "3", zon: "Zon Tadika", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Ketika kelas mengaji di Tadika, cikgu membacakan ayat tentang perintah solat dan zakat. Surah manakah yang menyebut perintah tersebut?",
        pilihan: ["Surah al-Fatihah", "Surah al-Baqarah ayat 43", "Surah al-Ikhlas", "Surah an-Nas"],
        jawapan: ["B"],
        penerangan: "Dalil zakat terdapat dalam Surah al-Baqarah ayat 43.",
        dialog: "Pintu ilmu di batu 3 terbuka apabila kamu tahu dalil naqli zakat!",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "4", zon: "Zon Tadika", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Menjelang raya, ayah membawa kamu ke surau dekat Tadika untuk bayar zakat fitrah. Berapakah kadar zakat fitrah bagi 1 gantang Baghdad dalam ukuran berat beras?",
        pilihan: ["1.5 kg", "2.0 kg", "2.7 kg", "5.0 kg"],
        jawapan: ["C"],
        penerangan: "Kadar zakat fitrah ialah 1 gantang Baghdad bersamaan 2.7 kilogram beras.",
        dialog: "Pada bulan Ramadan, umat Islam wajib menunaikan zakat fitrah. Tahukah kamu kadarnya?",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "5", zon: "Zon Tadika", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Di malam terakhir Ramadan sebelum cuti Tadika, ayah memberitahu bahawa waktu wajib mengeluarkan zakat fitrah ialah selepas terbenam matahari pada hari terakhir Ramadan.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Benar! Selepas terbenam matahari pada hari terakhir Ramadan ialah waktu wajib zakat fitrah.",
        dialog: "Semak ketepatan masa! Bilakah masuknya waktu wajib zakat fitrah?",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "6", zon: "Zon Tadika", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Bila kawan Tadika terlupa memberitahu ayahnya untuk membayar zakat fitrah sehingga selepas terbenam matahari pada hari pertama Hari Raya Aidilfitri, apakah hukumnya?",
        pilihan: ["Sunat", "Harus", "Makruh", "Haram"],
        jawapan: ["D"],
        penerangan: "Haram melewatkan zakat fitrah sehingga selepas terbenam matahari pada 1 Syawal.",
        dialog: "Jangan sampai terlambat membayar zakat fitrah pada hari raya!",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "7", zon: "Zon Tadika", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Dalam kuiz raya di Tadika, cikgu menyatakan antara syarat wajib zakat fitrah ialah hidup pada akhir bulan Ramadan dan awal bulan Syawal.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Syarat wajib zakat fitrah ialah Islam, hidup akhir Ramadan/awal Syawal, dan ada lebihan keperluan.",
        dialog: "Tahniah! Kamu sudah tamat di Zon Tadika. Seterusnya kita melangkah masuk ke Sekolah!",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },

    // ==========================================
    // ZON 2: SEKOLAH (BATU 8 - 14)
    // ==========================================
    {
        kod: "8", zon: "Zon Sekolah", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Hari pertama di Sekolah, cikgu Pendidikan Islam meminta kamu melukis carta asnaf. Berapakah jumlah golongan asnaf yang layak menerima zakat berdasarkan Surah at-Taubah ayat 60?",
        pilihan: ["6 golongan", "7 golongan", "8 golongan", "10 golongan"],
        jawapan: ["C"],
        penerangan: "Terdapat 8 golongan asnaf yang layak menerima zakat.",
        dialog: "Selamat tiba di Sekolah! Di sini kamu akan mengenali siapa yang berhak menerima zakat.",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "9", zon: "Zon Sekolah", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Semasa perbincangan kumpulan di sekolah, rakanmu menulis: Fakir ialah orang yang tidak mempunyai harta mencukupi untuk keperluan asas diri seperti makan, minum, pakaian dan tempat tinggal.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Fakir tidak mampu memenuhi keperluan asas kehidupannya.",
        dialog: "Kenali golongan pertama dengan betul supaya agihan zakat sampai kepada yang berhak.",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "10", zon: "Zon Sekolah", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Di kaunter kutipan zakat sekolah, seorang pengawas berpendapat: Amil merupakan individu yang dilantik oleh pemerintah untuk mengumpul dan mengagihkan zakat.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Amil menguruskan kutipan dan agihan zakat secara teratur.",
        dialog: "Heh! Amil? Siapa peduli tentang tugas mereka? Buktikan kamu tahu!",
        watak: "Si Bakhil", mata: 10, wang: 100
    },
    {
        kod: "11", zon: "Zon Sekolah", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Semasa ujian bulanan di sekolah, kamu ternampak pernyataan: Muallaf ialah golongan yang dibebani hutang dan tidak mampu membayarnya.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Salah"],
        penerangan: "Salah! Muallaf ialah orang yang baru memeluk Islam, manakala golongan berhutang ialah Gharimin.",
        dialog: "Hahaha! Aku sengaja tukar maksud asnaf dalam kertas ujian. Dapatkah kamu kesan?",
        watak: "Si Bakhil", mata: 10, wang: 100
    },
    {
        kod: "12", zon: "Zon Sekolah", tahap: "C2 - Memahami", tahapRingkas: "Mudah",
        format: "betul-salah",
        soalan: "Seorang pelajar dari luar negeri yang menyertai pertandingan di sekolahmu terputus belanja perjalanan pulang. Betulkah Ibnu Sabil ialah orang yang bermusafir dengan tujuan yang diharuskan syarak kemudian terputus perbelanjaan?",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Ibnu Sabil ialah musafir yang kehabisan bekalan dalam perjalanan yang baik.",
        dialog: "Jangan biarkan Si Bakhil mengelirukan kamu tentang maksud Ibnu Sabil!",
        watak: "Cikgu Ahmad", mata: 10, wang: 100
    },
    {
        kod: "13", zon: "Zon Sekolah", tahap: "C4 - Menganalisis", tahapRingkas: "Mencabar",
        format: "objektif",
        soalan: "Di kantin sekolah, Si Bakhil berbisik agar kamu kedekut dan tidak menderma. Sebenarnya, apakah hikmah zakat terhadap pemberi?",
        pilihan: ["Mendidik jiwa pemurah & menjauhi sifat bakhil", "Menambahkan sifat sombong", "Mengurangkan keberkatan harta", "Memutuskan silaturahim"],
        jawapan: ["A"],
        penerangan: "Zakat mendidik jiwa pemberi supaya pemurah dan menjauhi sifat bakhil.",
        dialog: "Berhenti! Buat apa bagi duit pada orang lain? Lebih baik simpan sendiri!",
        watak: "Si Bakhil", mata: 15, wang: 200
    },
    {
        kod: "14", zon: "Zon Sekolah", tahap: "C4 - Menganalisis", tahapRingkas: "Mencabar",
        format: "betul-salah",
        soalan: "Di akhir sesi persekolahan, guru besar berpesan: Antara hikmah zakat terhadap masyarakat ialah merapatkan jurang antara golongan kaya dengan golongan miskin.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Zakat mengeratkan ukhuwah dan merapatkan jurang kaya dan miskin.",
        dialog: "Kamu berjaya menewaskan hasutan Si Bakhil di Zon Sekolah! Mari melangkah ke Universiti.",
        watak: "Cikgu Ahmad", mata: 15, wang: 200
    },

    // ==========================================
    // ZON 3: UNIVERSITI (BATU 15 - 21)
    // ==========================================
    {
        kod: "15", zon: "Zon Universiti", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Dalam kuliah Pengurusan Harta di Universiti, Dr. Nur bertanya: Apakah maksud Nisab dalam zakat harta?",
        pilihan: ["Tempoh setahun Hijrah", "Kadar minimum harta yang diwajibkan zakat", "Lebihan makan malam raya", "Harta milik penuh"],
        jawapan: ["B"],
        penerangan: "Nisab ialah kadar tertentu/minimum yang diwajibkan zakat.",
        dialog: "Selamat datang ke menara gading! Di sini kita mendalami syarat wajib zakat harta.",
        watak: "Dr. Nur", mata: 15, wang: 200
    },
    {
        kod: "16", zon: "Zon Universiti", tahap: "C1 - Mengingat", tahapRingkas: "Mudah",
        format: "objektif",
        soalan: "Semasa menyiapkan tugasan di perpustakaan Universiti, kamu perlu mendefinisikan istilah Haul. Apakah maksud Haul?",
        pilihan: ["Genap tempoh setahun Hijrah", "Kadar peratusan zakat", "Timbangan beras zakat fitrah", "Bilangan haiwan ternakan"],
        jawapan: ["A"],
        penerangan: "Haul bermaksud genap tempoh pemilikan harta selama setahun Hijrah.",
        dialog: "Ingat perbezaan antara nisab dan haul sebelum melangkah ke batu seterusnya!",
        watak: "Dr. Nur", mata: 15, wang: 200
    },
    {
        kod: "17", zon: "Zon Universiti", tahap: "C2 - Memahami", tahapRingkas: "Sederhana",
        format: "multiple",
        soalan: "Untuk membentangkan tajuk Zakat Harta di dewan kuliah Universiti, pilih semua syarat wajib mengeluarkan zakat harta:",
        pilihan: ["Islam", "Merdeka", "Sempurna milik", "Cukup nisab & cukup haul"],
        jawapan: ["A", "B", "C", "D"],
        penerangan: "Kesemua pilihan A, B, C dan D adalah 5 syarat wajib zakat harta.",
        dialog: "Pilih semua syarat yang tepat untuk membuka gerbang ilmu Universiti!",
        watak: "Dr. Nur", mata: 15, wang: 200
    },
    {
        kod: "18", zon: "Zon Universiti", tahap: "C3 - Mengaplikasi", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Semasa kajian lapangan Universiti di sawah padi, Petani Salim memperoleh hasil padi 2,000 kg menggunakan jentera berkos tinggi. Berapakah zakat pada kadar 5%?",
        pilihan: ["50 kg", "100 kg", "200 kg", "Tidak wajib"],
        jawapan: ["B"],
        penerangan: "2,000 kg × 5% = 100 kg.",
        dialog: "Gunakan ilmu pengiraan! Berapakah zakat bagi tanaman yang guna jentera?",
        watak: "Dr. Nur", mata: 15, wang: 200
    },
    {
        kod: "19", zon: "Zon Universiti", tahap: "C3 - Mengaplikasi", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Dalam projek kajian yang sama, Petani Razak menuai 2,600 kg padi menggunakan air hujan semula jadi. Berapakah zakat pada kadar 10%?",
        pilihan: ["65 kg", "130 kg", "260 kg", "520 kg"],
        jawapan: ["C"],
        penerangan: "Pengairan semula jadi ialah 10%. 2,600 kg × 10% = 260 kg.",
        dialog: "Ingat! Air hujan = 10%, manakala jentera berkos tinggi = 5%.",
        watak: "Dr. Nur", mata: 15, wang: 200
    },
    {
        kod: "20", zon: "Zon Universiti", tahap: "C4 - Menganalisis", tahapRingkas: "Mencabar",
        format: "betul-salah",
        soalan: "Seorang penternak di kampung kajianmu bertanya kepada pasukan Universiti: Lembu yang digunakan untuk membajak sawah tidak wajib dikenakan zakat ternakan.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Haiwan ternakan untuk bekerja seperti membajak tidak memenuhi syarat zakat ternakan.",
        dialog: "Semua lembu wajib dizakatkan! Jangan fikir panjang!",
        watak: "Si Bakhil", mata: 20, wang: 300
    },
    {
        kod: "21", zon: "Zon Universiti", tahap: "C4 - Menganalisis", tahapRingkas: "Mencabar",
        format: "multiple",
        soalan: "Sebelum tamat pengajian di Universiti, lengkapkan nota kajianmu. Pilih nisab minimum zakat haiwan ternakan yang BETUL:",
        pilihan: ["40 ekor kambing", "30 ekor lembu", "5 ekor unta", "10 ekor ayam"],
        jawapan: ["A", "B", "C"],
        penerangan: "Nisab minimum: kambing (40 ekor), lembu/kerbau (30 ekor), unta (5 ekor).",
        dialog: "Ujian terakhir sebelum alam pekerjaan! Teliti setiap pilihan.",
        watak: "Dr. Nur", mata: 20, wang: 300
    },

    // ==========================================
    // ZON 4: TEMPAT KERJA (BATU 22 - 29)
    // ==========================================
    {
        kod: "22", zon: "Zon Tempat Kerja", tahap: "C3 - Mengaplikasi", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Kini kamu mula bekerja! Rakan sekerja kamu, Puan Aminah, menyimpan emas seberat 100g selama 14 bulan (RM300/g). Berapakah zakat pada kadar 2.5%?",
        pilihan: ["RM750", "RM1,500", "RM3,000", "Tidak wajib"],
        jawapan: ["A"],
        penerangan: "100g × RM300 = RM30,000. Zakat = RM30,000 × 2.5% = RM750.",
        dialog: "Kini kamu bekerja dan ada harta! Emas itu milikmu, jangan beri pada sesiapa!",
        watak: "Si Bakhil", mata: 20, wang: 300
    },
    {
        kod: "23", zon: "Zon Tempat Kerja", tahap: "C1 - Mengingat", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Selepas menerima gaji pertama, kamu mahu mula menyimpan emas dan wang. Berapakah nisab minimum bagi zakat emas dan mata wang?",
        pilihan: ["50 gram emas", "85 gram emas (20 mithqal)", "200 gram emas", "595 gram emas"],
        jawapan: ["B"],
        penerangan: "Nisab emas dan mata wang ialah 20 mithqal (85 gram emas).",
        dialog: "Pastikan kamu tahu nisab emas sebelum terpedaya dengan bisikan Si Bakhil!",
        watak: "Encik Ismail", mata: 20, wang: 300
    },
    {
        kod: "24", zon: "Zon Tempat Kerja", tahap: "C2 - Memahami", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Di bahagian sumber manusia (HR), kamu diberitahu tentang potongan zakat pendapatan. Antara berikut, yang manakah termasuk dalam zakat pendapatan?",
        pilihan: ["Upah, gaji, bonus, elaun dan komisen", "Harta pusaka sahaja", "Hadiah mainan", "Bantuan makanan"],
        jawapan: ["A"],
        penerangan: "Zakat pendapatan merangkumi upah, gaji, bonus, elaun dan komisen pada kadar 2.5%.",
        dialog: "Gaji dan bonus kamu dah banyak! Ingat hak asnaf di dalamnya.",
        watak: "Encik Ismail", mata: 20, wang: 300
    },
    {
        kod: "25", zon: "Zon Tempat Kerja", tahap: "C3 - Mengaplikasi", tahapRingkas: "Sederhana",
        format: "objektif",
        soalan: "Setelah naik pangkat, kamu turut berniaga kecil-kecilan dan melabur saham. Berapakah kadar zakat perniagaan dan zakat saham?",
        pilihan: ["1%", "2.5%", "5%", "10%"],
        jawapan: ["B"],
        penerangan: "Kadar zakat perniagaan dan saham ialah 2.5% apabila cukup nisab 85g emas dan haul.",
        dialog: "Harta perniagaan dan saham juga wajib dizakatkan pada kadar yang tepat!",
        watak: "Encik Ismail", mata: 20, wang: 300
    },
    {
        kod: "26", zon: "Zon Tempat Kerja", tahap: "C3 - Mengaplikasi", tahapRingkas: "Mencabar",
        format: "objektif",
        soalan: "Di tapak projek syarikatmu, seorang kontraktor menemui harta rikaz bernilai RM50,000. Berapakah zakat pada kadar 20% (1/5)?",
        pilihan: ["RM1,250", "RM2,500", "RM10,000", "RM20,000"],
        jawapan: ["C"],
        penerangan: "Zakat rikaz: RM50,000 × 20% = RM10,000 dan tidak disyaratkan cukup haul.",
        dialog: "Simpan sahaja harta karun itu! Siapa yang akan tahu?",
        watak: "Si Bakhil", mata: 20, wang: 300
    },
    {
        kod: "27", zon: "Zon Tempat Kerja", tahap: "C4 - Menganalisis", tahapRingkas: "Mencabar",
        format: "betul-salah",
        soalan: "Dalam mesyuarat syarikat perlombongan dan cari gali, seorang pengurus menyatakan: Bagi zakat galian dan rikaz, tidak disyaratkan cukup haul kerana wajib dikeluarkan selepas diperoleh.",
        pilihan: ["Betul", "Salah"],
        jawapan: ["Betul"],
        penerangan: "Betul! Galian (2.5%) dan rikaz (20% / 1/5) tidak disyaratkan cukup haul.",
        dialog: "Jangan tunggu setahun untuk galian dan rikaz!",
        watak: "Encik Ismail", mata: 20, wang: 300
    },
    {
        kod: "28", zon: "Zon Tempat Kerja", tahap: "C5 - Menilai", tahapRingkas: "Mencabar",
        format: "objektif",
        soalan: "Syarikatmu bekerjasama dengan institusi zakat untuk program CSR. Apakah strategi terbaik institusi zakat untuk membantu fakir dan miskin keluar daripada kemiskinan?",
        pilihan: ["Bantuan makanan sekali sahaja", "Modal perniagaan, peralatan & latihan kemahiran", "Menutup kaunter zakat", "Menghukum pembayar"],
        jawapan: ["B"],
        penerangan: "Modal perniagaan, peralatan dan latihan kemahiran membantu mereka berdikari.",
        dialog: "Buat penilaian bijak untuk kemakmuran masyarakat!",
        watak: "Encik Ismail", mata: 20, wang: 300
    },
    {
        kod: "29", zon: "Zon Tempat Kerja • Pintu Makkah", tahap: "C5 - Menilai", tahapRingkas: "Mencabar",
        format: "objektif",
        soalan: "Sebagai ujian kerjaya terakhir sebelum berangkat menunaikan Umrah, apakah mekanisme terbaik memastikan amil sentiasa amanah dan berintegriti menguruskan zakat?",
        pilihan: ["Tiada rekod kutipan", "Melantik kenalan rapat sahaja", "Pengauditan berkala, resit digital rasmi & pemantauan syariah", "Serah kepada seorang individu"],
        jawapan: ["C"],
        penerangan: "Pengauditan berkala, resit digital dan pemantauan syariah menjamin integriti pengurusan zakat.",
        dialog: "Inilah batu terakhir sebelum Tanah Suci! Tewaskan Si Bakhil untuk tiba di Umrah!",
        watak: "Si Bakhil", mata: 25, wang: 500
    }
];

// ==========================================
// DATA PEMAIN DAN CABARAN
// ==========================================

const kodSemasa = new URLSearchParams(window.location.search)
    .get("code") || localStorage.getItem("kodPetakSemasa") || "1";

let cabaranSemasa = senaraiCabaran.find(c => c.kod === String(kodSemasa));

let kemajuanPemain = JSON.parse(
    localStorage.getItem("kemajuanPemain") || "[]"
);

let giliranPemain = Number(
    localStorage.getItem("giliranPemain") || 0
);

let sudahJawab = false;
const pemain = kemajuanPemain[giliranPemain];

// ==========================================
// PAPAR MAKLUMAT PEMAIN DAN CERITA
// ==========================================

function mulaPaparan() {
    mulakanBGM();

    if (!cabaranSemasa) {
        const story = document.getElementById("storyScreen");
        if (story) {
            story.innerHTML =
                "<h2>Cabaran batu " + kodSemasa + " tidak dijumpai!</h2>" +
                "<button onclick=\"kembaliKeBoard()\">Kembali ke Board Game</button>";
        }
        return;
    }

    if (!pemain) {
        const story = document.getElementById("storyScreen");
        if (story) {
            story.innerHTML =
                "<h2>Maklumat pemain tidak dijumpai.</h2>" +
                "<p>Sila kembali ke halaman pendaftaran atau board game.</p>" +
                "<button onclick=\"kembaliKeBoard()\">Kembali</button>";
        }
        return;
    }

    document.getElementById("namaPemain").textContent = pemain.nama;
    document.getElementById("kodCabaran").textContent = "Batu " + cabaranSemasa.kod;
    paparGambarWatak("watakIcon", cabaranSemasa.watak, "105px");
    document.getElementById("watakLabel").textContent = cabaranSemasa.watak.toUpperCase();
    document.getElementById("tajukCerita").textContent = cabaranSemasa.zon + " — " + cabaranSemasa.watak;
    document.getElementById("dialogCerita").textContent = cabaranSemasa.dialog;
    document.getElementById("notaCerita").textContent =
        "Kamu sedang berada di Batu " + cabaranSemasa.kod + " / 29. Bersedia untuk menjawab!";

    // Mainkan kata-kata semangat mengikut zon atau gelak Si Bakhil
    mainkanSemangatZon(cabaranSemasa);
}

// ==========================================
// PAPAR SOALAN
// ==========================================

function mulaCabaran() {
    document.getElementById("storyScreen").hidden = true;
    document.getElementById("questionScreen").hidden = false;
    document.getElementById("tahapSoalan").textContent =
        cabaranSemasa.tahap + " · " + cabaranSemasa.tahapRingkas;

    let namaFormat = "Objektif A–D";
    if (cabaranSemasa.format === "betul-salah") namaFormat = "Betul atau Salah";
    if (cabaranSemasa.format === "multiple") namaFormat = "Multiple Select";

    document.getElementById("formatSoalan").textContent = namaFormat;
    document.getElementById("nomborSoalan").textContent =
        "BATU " + cabaranSemasa.kod + " / 29";
    document.getElementById("teksSoalan").textContent = cabaranSemasa.soalan;
    paparGambarWatak("ikonMusuh", cabaranSemasa.watak, "76px");
    document.getElementById("namaWatakSoalan").textContent = cabaranSemasa.watak;
    document.getElementById("dialogWatakSoalan").textContent = cabaranSemasa.dialog;

    document.getElementById("questionProgress").style.width =
        (Number(cabaranSemasa.kod) / 29 * 100) + "%";

    const arahan = document.getElementById("arahanSoalan");
    if (cabaranSemasa.format === "multiple") {
        arahan.textContent = "Pilih SEMUA jawapan yang betul.";
    } else if (cabaranSemasa.format === "betul-salah") {
        arahan.textContent = "Pilih satu jawapan sahaja.";
    } else {
        arahan.textContent = "Pilih jawapan yang paling tepat.";
    }

    paparkanPilihan();
}

// ==========================================
// PAPAR PILIHAN JAWAPAN
// ==========================================

function paparkanPilihan() {
    const ruang = document.getElementById("pilihanJawapan");
    ruang.innerHTML = "";

    cabaranSemasa.pilihan.forEach((pilihan, index) => {
        const huruf = ["A", "B", "C", "D"][index];
        const label = document.createElement("label");
        label.className = "answer-choice";

        const input = document.createElement("input");
        input.type = cabaranSemasa.format === "multiple" ? "checkbox" : "radio";
        input.name = "jawapan";
        input.value = cabaranSemasa.format === "betul-salah" ? pilihan : huruf;

        const teks = document.createElement("span");
        teks.textContent = cabaranSemasa.format === "betul-salah"
            ? pilihan
            : huruf + ". " + pilihan;

        label.appendChild(input);
        label.appendChild(teks);
        ruang.appendChild(label);
    });
}

// ==========================================
// SEMAK JAWAPAN
// ==========================================

function semakJawapan() {
    if (sudahJawab) return;

    const pilihan = document.querySelectorAll('#pilihanJawapan input:checked');
    if (pilihan.length === 0) {
        alert("Sila pilih jawapan terlebih dahulu!");
        return;
    }

    const jawapanPengguna = Array.from(pilihan).map(item => item.value).sort();
    const jawapanBetul = [...cabaranSemasa.jawapan].sort();

    const betul =
        jawapanPengguna.length === jawapanBetul.length &&
        jawapanPengguna.every((nilai, index) => nilai === jawapanBetul[index]);

    sudahJawab = true;

    document.querySelectorAll('#pilihanJawapan input').forEach(i => i.disabled = true);
    document.getElementById("buttonJawab").disabled = true;

    kemaskiniMarkah(betul);
}

function kembaliKeBoard() {
    if (Number(pemain && pemain.kedudukan) >= 29 && Number(cabaranSemasa && cabaranSemasa.kod) === 29) {
        window.location.href = "ending.html";
    } else {
        window.location.href = "gameboard.html";
    }
}

// ==========================================
// FUNGSI KONFETI COMEL (BILA JAWAPAN BETUL)
// ==========================================
function lepaskanKonfeti() {
    const warna = ["#FFD700", "#2ecc71", "#3498db", "#e74c3c", "#9b59b6", "#f39c12"];
    for (let i = 0; i < 45; i++) {
        const k = document.createElement("div");
        k.style.position = "fixed";
        k.style.width = (Math.random() * 10 + 6) + "px";
        k.style.height = (Math.random() * 10 + 6) + "px";
        k.style.background = warna[Math.floor(Math.random() * warna.length)];
        k.style.left = (Math.random() * 100) + "vw";
        k.style.top = "-15px";
        k.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        k.style.zIndex = "10001";
        k.style.pointerEvents = "none";
        k.style.transition = `transform ${Math.random() * 1.5 + 1.5}s linear, opacity 2.5s ease-out`;
        document.body.appendChild(k);

        setTimeout(() => {
            k.style.transform = `translateY(105vh) rotate(${Math.random() * 720}deg)`;
            k.style.opacity = "0";
        }, 30);

        setTimeout(() => k.remove(), 3200);
    }
}

// ==========================================
// KEMASKINI MATA, WANG, KEDUDUKAN & POPUP COMEL
// ==========================================
function kemaskiniMarkah(betul) {
    const mataLama = Number(pemain.mata || 0);
    const wangLama = Number(pemain.wang || 0);
    const kedudukanLama = Number(pemain.kedudukan || Number(cabaranSemasa.kod));

    if (betul) {
        pemain.mata = mataLama + cabaranSemasa.mata;
        pemain.wang = wangLama + cabaranSemasa.wang;
        // Mainkan winsound + jawapanbetul
        mainkanSFX("win_sound", 0.8);
        setTimeout(() => mainkanSuara("jawapan_betul"), 450);
        lepaskanKonfeti();
    } else {
        // Auto undur 2 langkah tanpa perlu jawab soalan di petak penalti
        pemain.kedudukan = Math.max(0, kedudukanLama - 2);
        // Mainkan losesound + jawapansalah
        mainkanSFX("lose_sound", 0.8);
        setTimeout(() => mainkanSuara("jawapan_salah"), 450);

        const sejarah = JSON.parse(localStorage.getItem("sejarahPengembaraan") || "[]");
        sejarah.push({
            nama: pemain.nama,
            dari: kedudukanLama,
            ke: pemain.kedudukan,
            dadu: "Penalti -2"
        });
        localStorage.setItem("sejarahPengembaraan", JSON.stringify(sejarah));
    }

    kemajuanPemain[giliranPemain] = pemain;
    localStorage.setItem("kemajuanPemain", JSON.stringify(kemajuanPemain));

    // Auto tukar giliran ke pemain seterusnya (jika lebih daripada 1 pemain)
    if (kemajuanPemain.length > 1) {
        const giliranBaru = (giliranPemain + 1) % kemajuanPemain.length;
        localStorage.setItem("giliranPemain", String(giliranBaru));
    }

    // Tambah gaya animasi sekali sahaja
    if (!document.getElementById("popupAnimStyle")) {
        const style = document.createElement("style");
        style.id = "popupAnimStyle";
        style.textContent = `
            @keyframes popInComel {
                0% { transform: scale(0.6); opacity: 0; }
                70% { transform: scale(1.05); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }
            @keyframes gegarLembut {
                0%, 100% { transform: translateX(0); }
                20%, 60% { transform: translateX(-8px); }
                40%, 80% { transform: translateX(8px); }
            }
        `;
        document.head.appendChild(style);
    }

    // Buang popup lama jika ada
    const popupLama = document.getElementById("popupKeputusan");
    if (popupLama) popupLama.remove();

    // Bina popup notifikasi comel di tengah skrin (STYLE KEKAL SAMA)
    const overlay = document.createElement("div");
    overlay.id = "popupKeputusan";
    overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(4px);
        display: flex; align-items: center; justify-content: center;
        padding: 18px;
    `;

    const warnaTema = betul ? "#1b6e44" : "#b91c1c";
    const bgKotak = betul
        ? "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)"
        : "linear-gradient(180deg, #fef2f2 0%, #ffffff 100%)";
    const animasi = betul
        ? "popInComel 0.45s ease-out"
        : "popInComel 0.35s ease-out, gegarLembut 0.45s ease-in-out 0.3s";

    overlay.innerHTML = `
        <div style="
            background: ${bgKotak};
            border: 4px solid ${warnaTema};
            border-radius: 26px;
            max-width: 440px; width: 100%;
            padding: 28px 24px;
            text-align: center;
            box-shadow: 0 20px 50px rgba(0,0,0,0.28);
            animation: ${animasi};
            font-family: inherit;
        ">
            <div style="font-size: 4rem; line-height: 1; margin-bottom: 10px;">
                ${betul ? "🎉🏆✨" : "😅⚠️"}
            </div>

            <h2 style="margin: 0 0 8px; color: ${warnaTema}; font-size: 1.5rem;">
                ${betul ? "TAHNIAH! JAWAPAN BETUL!" : "MAAF! JAWAPAN SALAH"}
            </h2>

            <p style="margin: 0 0 14px; font-size: 0.98rem; color: #333; line-height: 1.5;">
                ${betul
                    ? `Hebat, <strong>${pemain.nama}</strong>! Anda menjawab dengan tepat dan kekal di <strong>Batu ${pemain.kedudukan}</strong>.`
                    : `Oh tidak, <strong>${pemain.nama}</strong>! Anda gagal menjawab soalan ini. Sila undur <strong>2 langkah ke belakang</strong> (Batu ${kedudukanLama} → <strong>Batu ${pemain.kedudukan}</strong>).`}
            </p>

            <div style="
                background: ${betul ? "#dcfce7" : "#fee2e2"};
                border: 2px dashed ${warnaTema};
                border-radius: 16px;
                padding: 12px 16px;
                margin-bottom: 14px;
                font-weight: bold;
                color: ${warnaTema};
                font-size: 1.05rem;
            ">
                ${betul
                    ? `🎁 Ganjaran Anda:<br>⭐ +${cabaranSemasa.mata} Mata &nbsp;|&nbsp; 💰 +RM${cabaranSemasa.wang}`
                    : `⏪ Penalti:<br>Undur 2 langkah ke Batu ${pemain.kedudukan} (Tiada soalan tambahan)`}
            </div>

            <p style="
                margin: 0 0 20px;
                font-size: 0.88rem;
                color: #4b5563;
                background: rgba(0,0,0,0.04);
                padding: 10px 12px;
                border-radius: 12px;
                line-height: 1.45;
            ">
                💡 <strong>Info:</strong> ${cabaranSemasa.penerangan}
            </p>

            <button type="button" onclick="kembaliKeBoard()" style="
                padding: 12px 28px;
                border-radius: 999px;
                border: none;
                background: ${warnaTema};
                color: #ffffff;
                font-size: 1rem;
                font-weight: bold;
                cursor: pointer;
                box-shadow: 0 6px 16px rgba(0,0,0,0.18);
                transition: transform 0.15s;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                ${Number(pemain.kedudukan) >= 29 && betul ? "Lihat Penamat (Umrah) 🕋" : "Kembali ke Board Game →"}
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
}

mulaPaparan();

function mulaPaparan() {
    mulakanBGM();

    if (!cabaranSemasa) {
        const story = document.getElementById("storyScreen");
        if (story) {
            story.innerHTML =
                "<h2>Cabaran batu " + kodSemasa + " tidak dijumpai!</h2>" +
                "<button onclick=\"kembaliKeBoard()\">Kembali ke Board Game</button>";
        }
        return;
    }

    if (!pemain) {
        const story = document.getElementById("storyScreen");
        if (story) {
            story.innerHTML =
                "<h2>Maklumat pemain tidak dijumpai.</h2>" +
                "<p>Sila kembali ke halaman pendaftaran atau board game.</p>" +
                "<button onclick=\"kembaliKeBoard()\">Kembali</button>";
        }
        return;
    }

    document.getElementById("namaPemain").textContent = pemain.nama;
    document.getElementById("kodCabaran").textContent = "Batu " + cabaranSemasa.kod;
    paparGambarWatak("watakIcon", cabaranSemasa.watak, "105px");
    document.getElementById("watakLabel").textContent = cabaranSemasa.watak.toUpperCase();
    document.getElementById("tajukCerita").textContent = cabaranSemasa.zon + " — " + cabaranSemasa.watak;
    document.getElementById("dialogCerita").textContent = cabaranSemasa.dialog;
    document.getElementById("notaCerita").textContent =
        "Kamu sedang berada di Batu " + cabaranSemasa.kod + " / 29. Bersedia untuk menjawab!";

    // Cuba mainkan terus; jika browser sekat autoplay, ia akan berbunyi sebaik sahaja pengguna klik skrin
    mainkanSemangatZon(cabaranSemasa);
    document.addEventListener("click", () => {
        if (audioAktif && (!audioSuaraSemasa || audioSuaraSemasa.paused)) {
            mainkanSemangatZon(cabaranSemasa);
        }
    }, { once: true });
}