// ========================================
// MISI KUIZ ZAKAT - 20 SOALAN
// ========================================

const senaraiSoalan = [
    {
        kategori: "ASAS ZAKAT",
        soalan: "Apakah hukum mengeluarkan zakat?",
        pilihan: ["Sunat", "Wajib", "Harus", "Makruh"],
        jawapan: 1,
        penerangan: "Hukum mengeluarkan zakat ialah wajib."
    },
    {
        kategori: "ASAS ZAKAT",
        soalan: "Apakah maksud zakat?",
        pilihan: [
            "Memberikan semua harta kepada orang lain",
            "Mengeluarkan sebahagian harta tertentu kepada golongan yang berhak",
            "Menyimpan harta sepanjang tahun",
            "Membeli barangan keperluan"
        ],
        jawapan: 1,
        penerangan: "Zakat ialah mengeluarkan sebahagian harta tertentu kepada golongan yang berhak menerimanya mengikut syarat syarak."
    },
    {
        kategori: "ASAS ZAKAT",
        soalan: "Berapakah jenis zakat yang utama ?",
        pilihan: ["Satu", "Dua", "Tiga", "Empat"],
        jawapan: 1,
        penerangan: "Dua jenis zakat ialah zakat fitrah dan zakat harta."
    },
    {
        kategori: "ASNAF",
        soalan: "Berapakah jumlah golongan asnaf yang layak menerima zakat?",
        pilihan: ["Empat", "Enam", "Lapan", "Sepuluh"],
        jawapan: 2,
        penerangan: "Terdapat lapan golongan asnaf yang layak menerima zakat."
    },
    {
        kategori: "ASNAF",
        soalan: "Siapakah yang dimaksudkan dengan amil?",
        pilihan: [
            "Orang yang baru memeluk Islam",
            "Orang yang mengumpul dan mengagihkan zakat",
            "Orang yang bermusafir",
            "Orang yang mempunyai banyak harta"
        ],
        jawapan: 1,
        penerangan: "Amil ialah mereka yang dilantik oleh pemerintah untuk mengumpul dan mengagihkan zakat."
    },
    {
        kategori: "ASNAF",
        soalan: "Golongan yang baru memeluk Islam dikenali sebagai ...",
        pilihan: ["Fakir", "Miskin", "Muallaf", "Ibnu Sabil"],
        jawapan: 2,
        penerangan: "Muallaf ialah orang yang baru memeluk Islam."
    },
    {
        kategori: "ASNAF",
        soalan: "Siapakah Ibnu Sabil?",
        pilihan: [
            "Orang yang bermusafir dan terputus perbelanjaan",
            "Orang yang menguruskan zakat",
            "Orang yang baru memeluk Islam",
            "Orang yang mengumpul harta"
        ],
        jawapan: 0,
        penerangan: "Ibnu Sabil ialah orang yang bermusafir dengan tujuan yang diharuskan syarak, kemudian terputus perbelanjaan."
    },
    {
        kategori: "ASNAF",
        soalan: "Golongan yang berjuang di jalan Allah SWT dikenali sebagai ...",
        pilihan: ["Amil", "Fisabilillah", "Muallaf", "Hamba"],
        jawapan: 1,
        penerangan: "Fisabilillah ialah golongan yang berjuang di jalan Allah SWT."
    },
    {
        kategori: "HIKMAH ZAKAT",
        soalan: "Apakah salah satu hikmah zakat terhadap pemberi?",
        pilihan: [
            "Melahirkan sifat bakhil",
            "Mendidik jiwa supaya pemurah",
            "Menambahkan sifat hasad dengki",
            "Menggalakkan pembaziran"
        ],
        jawapan: 1,
        penerangan: "Zakat mendidik jiwa pemberi supaya pemurah dan menjauhi sifat bakhil."
    },
    {
        kategori: "HIKMAH ZAKAT",
        soalan: "Bagaimanakah zakat membantu masyarakat?",
        pilihan: [
            "Mewujudkan perselisihan",
            "Merapatkan jurang antara golongan kaya dengan miskin",
            "Menggalakkan sikap mementingkan diri",
            "Mengurangkan semangat persaudaraan"
        ],
        jawapan: 1,
        penerangan: "Zakat membantu merapatkan jurang perbezaan antara golongan kaya dengan golongan miskin."
    },
    {
        kategori: "ZAKAT FITRAH",
        soalan: "Bilakah zakat fitrah diwajibkan?",
        pilihan: [
            "Pada awal bulan Muharam",
            "Pada akhir Ramadan dan awal Syawal apabila memenuhi syarat",
            "Pada setiap hari Jumaat",
            "Pada bulan Rejab sahaja"
        ],
        jawapan: 1,
        penerangan: "Antara syaratnya ialah hidup pada akhir Ramadan dan awal Syawal."
    },
    {
        kategori: "ZAKAT FITRAH",
        soalan: "Berapakah kadar satu gantang Baghdad dalam buku teks?",
        pilihan: ["1.0 kg", "2.0 kg", "2.7 kg", "5.0 kg"],
        jawapan: 2,
        penerangan: "Satu gantang Baghdad bersamaan 2.7 kilogram beras."
    },
    {
        kategori: "ZAKAT FITRAH",
        soalan: "Apakah salah satu syarat wajib zakat fitrah?",
        pilihan: [
            "Mempunyai kenderaan",
            "Beragama Islam",
            "Mempunyai rumah besar",
            "Mempunyai perniagaan"
        ],
        jawapan: 1,
        penerangan: "Islam ialah salah satu syarat wajib zakat fitrah."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Antara berikut, yang manakah contoh zakat harta?",
        pilihan: [
            "Zakat fitrah sahaja",
            "Zakat tanaman dan buah-buahan",
            "Sedekah makanan",
            "Hadiah hari lahir"
        ],
        jawapan: 1,
        penerangan: "Zakat tanaman dan buah-buahan merupakan salah satu jenis zakat harta."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Berapakah kadar zakat tanaman yang menggunakan air hujan?",
        pilihan: ["2.5%", "5%", "10%", "20%"],
        jawapan: 2,
        penerangan: "Kadar zakat tanaman yang menggunakan air hujan atau aliran sungai ialah 10%."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Berapakah kadar zakat tanaman yang menggunakan pengairan berkos?",
        pilihan: ["2.5%", "5%", "10%", "20%"],
        jawapan: 1,
        penerangan: "Kadar zakat tanaman yang menggunakan jentera atau tenaga manusia dan memerlukan kos tinggi ialah 5%."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Berapakah kadar zakat emas, perak dan mata wang?",
        pilihan: ["1%", "2.5%", "5%", "20%"],
        jawapan: 1,
        penerangan: "Kadar zakat emas, perak dan mata wang  ialah 2.5%."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Berapakah kadar zakat perniagaan?",
        pilihan: ["2.5%", "5%", "10%", "20%"],
        jawapan: 0,
        penerangan: "Kadar zakat perniagaan ialah 2.5%."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Berapakah kadar zakat rikaz?",
        pilihan: ["2.5%", "5%", "10%", "20%"],
        jawapan: 3,
        penerangan: "Kadar zakat rikaz ialah 20% atau 1/5."
    },
    {
        kategori: "ZAKAT HARTA",
        soalan: "Apakah maksud rikaz?",
        pilihan: [
            "Hasil tanaman padi",
            "Harta yang tertanam di dalam tanah",
            "Wang hasil perniagaan",
            "Haiwan ternakan"
        ],
        jawapan: 1,
        penerangan: "Rikaz ialah harta yang tertanam di dalam tanah."
    }
];


// ========================================
// PEMBOLEH UBAH PERMAINAN
// ========================================

let nomborSoalan = 0;
let jumlahMata = 0;
let jumlahBetul = 0;
let sudahJawab = false;
let audioAktif = true;


// ========================================
// AUDIO GAME (FAIL MP3 SEBENAR)
// ========================================

const QUIZ_AUDIO = {
    bgm:  "../audio/quizislamic.mp3",
    win:  "../audio/winsound.mp3",
    lose: "../audio/losesound.mp3"
};
// Nota: Jika fail HTML mini quiz berada di LUAR folder 'pages/', buang '../' jadi "audio/..."

let bgmKuiz = null;

function mainkanKesan(laluan, volume = 0.8) {
    if (!audioAktif) return;
    const sfx = new Audio(laluan);
    sfx.volume = volume;
    sfx.play().catch(err => console.warn("Audio kesan gagal:", err));
}

function bunyiBetul() {
    mainkanKesan(QUIZ_AUDIO.win, 0.8);
}

function bunyiSalah() {
    mainkanKesan(QUIZ_AUDIO.lose, 0.8);
}

function bunyiMenang() {
    mainkanKesan(QUIZ_AUDIO.win, 0.9);
}

function mulaMuzik() {
    if (!audioAktif) return;
    if (!bgmKuiz) {
        bgmKuiz = new Audio(QUIZ_AUDIO.bgm);
        bgmKuiz.loop = true;
        bgmKuiz.volume = 0.12; // perlahan sayup-sayup
    }
    bgmKuiz.play().catch(err => console.warn("BGM kuiz gagal:", err));
}

function hentikanMuzik() {
    if (bgmKuiz) {
        bgmKuiz.pause();
        bgmKuiz.currentTime = 0;
    }
}

function toggleAudio() {
    audioAktif = !audioAktif;

    const butang = document.getElementById("audioButton");
    if (butang) {
        butang.textContent = audioAktif
            ? "🔊 Audio: ON"
            : "🔇 Audio: OFF";
    }

    if (audioAktif) {
        mulaMuzik();
    } else {
        if (bgmKuiz) bgmKuiz.pause();
    }
}


// ========================================
// MULAKAN KUIZ
// ========================================

function mulaKuiz() {
    nomborSoalan = 0;
    jumlahMata = 0;
    jumlahBetul = 0;

    document.getElementById("introScreen").hidden = true;
    document.getElementById("resultScreen").hidden = true;
    document.getElementById("gameScreen").hidden = false;

    mulaMuzik();
    paparkanSoalan();
}


// ========================================
// PAPARKAN SOALAN
// ========================================

function paparkanSoalan() {

    sudahJawab = false;

    const data = senaraiSoalan[nomborSoalan];

    document.getElementById("questionNumber").textContent =
        `Soalan ${nomborSoalan + 1} / ${senaraiSoalan.length}`;

    document.getElementById("scoreDisplay").textContent =
        `⭐ ${jumlahMata} mata`;

    document.getElementById("questionCategory").textContent =
        data.kategori;

    document.getElementById("questionText").textContent =
        data.soalan;

    document.getElementById("quizProgress").style.width =
        `${(nomborSoalan / senaraiSoalan.length) * 100}%`;

    document.getElementById("mascot").textContent = "🦉";

    document.getElementById("feedbackBox").hidden = true;
    document.getElementById("nextButton").hidden = true;

    const ruang = document.getElementById("answerOptions");
    ruang.innerHTML = "";

    data.pilihan.forEach((pilihan, index) => {

        const butang = document.createElement("button");

        butang.className = "answer-button";
        butang.textContent =
            `${String.fromCharCode(65 + index)}. ${pilihan}`;

        butang.onclick = () => semakJawapan(index);

        ruang.appendChild(butang);
    });
}


// ========================================
// SEMAK JAWAPAN
// ========================================

function semakJawapan(pilihan) {

    if (sudahJawab) return;

    sudahJawab = true;

    const data = senaraiSoalan[nomborSoalan];
    const semuaButang = document.querySelectorAll(".answer-button");
    const feedback = document.getElementById("feedbackBox");

    semuaButang.forEach((butang, index) => {

        butang.disabled = true;

        if (index === data.jawapan) {
            butang.classList.add("jawapan-betul");
        }

        if (index === pilihan && index !== data.jawapan) {
            butang.classList.add("jawapan-salah");
        }
    });

    if (pilihan === data.jawapan) {

        jumlahMata += 10;
        jumlahBetul++;

        bunyiBetul();

        document.getElementById("mascot").textContent = "🥳";

        feedback.className = "feedback-box feedback-betul";
        feedback.innerHTML = `
            <h3>🎉 TAHNIAH! JAWAPAN BETUL!</h3>
            <p>${data.penerangan}</p>
            <strong>+10 mata ⭐</strong>
        `;

    } else {

        bunyiSalah();

        document.getElementById("mascot").textContent = "🤗";

        feedback.className = "feedback-box feedback-salah";
        feedback.innerHTML = `
            <h3>💚 Jangan putus asa!</h3>
            <p>Jawapan yang betul ialah:
            <strong>${data.pilihan[data.jawapan]}</strong></p>
            <p>${data.penerangan}</p>
            <strong>Teruskan mencuba!</strong>
        `;
    }

    feedback.hidden = false;

    document.getElementById("scoreDisplay").textContent =
        `⭐ ${jumlahMata} mata`;

    const butangSeterusnya = document.getElementById("nextButton");

    butangSeterusnya.hidden = false;

    butangSeterusnya.textContent =
        nomborSoalan === senaraiSoalan.length - 1
            ? "LIHAT KEPUTUSAN 🏆"
            : "SOALAN SETERUSNYA →";
}


// ========================================
// SOALAN SETERUSNYA
// ========================================

function soalanSeterusnya() {

    nomborSoalan++;

    if (nomborSoalan < senaraiSoalan.length) {
        paparkanSoalan();
    } else {
        paparKeputusan();
    }
}


// ========================================
// PAPARKAN KEPUTUSAN
// ========================================

function paparKeputusan() {

    hentikanMuzik();

    document.getElementById("gameScreen").hidden = true;
    document.getElementById("resultScreen").hidden = false;

    document.getElementById("finalScore").textContent =
        `${jumlahMata} / 200`;

    document.getElementById("correctCount").textContent =
        `Jawapan betul: ${jumlahBetul} daripada 20 soalan.`;

    const peratus = (jumlahBetul / 20) * 100;

    let tajuk = "";
    let mesej = "";
    let maskot = "";

    if (peratus >= 90) {
        tajuk = "Wah, Hebatnya! 🌟";
        mesej = "Kamu memang Pengembara Zakat yang hebat!";
        maskot = "🏆";
    } else if (peratus >= 70) {
        tajuk = "Syabas, Pengembara! 🎉";
        mesej = "Pengetahuan zakat kamu semakin mantap!";
        maskot = "🥳";
    } else if (peratus >= 50) {
        tajuk = "Bagus, Teruskan Usaha! 💚";
        mesej = "Kamu semakin memahami ilmu zakat. Teruskan belajar!";
        maskot = "😊";
    } else {
        tajuk = "Jangan Berputus Asa! 🌱";
        mesej = "Baca semula Nota Zakat dan cuba sekali lagi!";
        maskot = "🌻";
    }

    document.getElementById("resultTitle").textContent = tajuk;
    document.getElementById("resultMessage").textContent = mesej;
    document.getElementById("resultMascot").textContent = maskot;

    const bintang = jumlahBetul >= 18 ? "⭐⭐⭐"
        : jumlahBetul >= 13 ? "⭐⭐"
        : jumlahBetul >= 8 ? "⭐"
        : "🌱";

    document.getElementById("starResult").textContent = bintang;

    document.getElementById("quizProgress").style.width = "100%";

    if (peratus >= 50) {
        bunyiMenang();
    }
}


// ========================================
// ULANG KUIZ
// ========================================

function ulangKuiz() {
    hentikanMuzik();

    document.getElementById("resultScreen").hidden = true;
    document.getElementById("introScreen").hidden = false;

    nomborSoalan = 0;
    jumlahMata = 0;
    jumlahBetul = 0;
}