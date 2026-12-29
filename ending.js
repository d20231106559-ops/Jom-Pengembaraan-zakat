// ==========================================
// AUDIO PENAMAT (PENGEMBARAAN ZAKAT)
// ==========================================
const ENDING_AUDIO = {
    bgm:     "../audio/quizislamic.mp3",
    win:     "../audio/winsound.mp3",
    tahniah: "../audio/ucapantahniah.mp3"
};

let bgmEnding = null;
let audioTahniah = null;
let suaraSudahMain = false;

function mainkanAudioEnding() {
    // 1. Muzik latar perlahan (sayup-sayup)
    if (!bgmEnding) {
        bgmEnding = new Audio(ENDING_AUDIO.bgm);
        bgmEnding.loop = true;
        bgmEnding.volume = 0.12;
    }
    bgmEnding.play().catch(err => console.warn("BGM ending gagal:", err));

    // 2. Bunyi winsound diikuti ucapantahniah
    if (!suaraSudahMain) {
        const win = new Audio(ENDING_AUDIO.win);
        win.volume = 0.8;
        win.play().then(() => {
            suaraSudahMain = true;
            setTimeout(() => {
                audioTahniah = new Audio(ENDING_AUDIO.tahniah);
                audioTahniah.volume = 1.0;
                audioTahniah.play().catch(err => console.warn("Tahniah gagal:", err));
            }, 600);
        }).catch(err => {
            console.warn("Autoplay disekat, tunggu klik:", err);
        });
    }
}

// Bina butang main audio supaya gerenti berbunyi bila browser sekat autoplay
function binaButangAudioEnding() {
    if (document.getElementById("btnAudioEnding")) return;
    const btn = document.createElement("button");
    btn.id = "btnAudioEnding";
    btn.textContent = "🔊 Dengar Ucapan Tahniah";
    btn.style.cssText = `
        display: block;
        margin: 12px auto 18px;
        padding: 10px 22px;
        border-radius: 999px;
        border: none;
        background: #1b6e44;
        color: #fff;
        font-weight: bold;
        font-size: 0.95rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.18);
    `;
    btn.onclick = () => {
        suaraSudahMain = false;
        mainkanAudioEnding();
    };
    const sasaran = document.getElementById("senarai-pencapaian") || document.body;
    sasaran.parentNode.insertBefore(btn, sasaran);
}

binaButangAudioEnding();


// ==========================================
// DAPATKAN REKOD PEMAIN
// ==========================================
const kemajuanAkhir =
    JSON.parse(localStorage.getItem("kemajuanPemain")) || [];

const paparanPencapaian =
    document.getElementById("senarai-pencapaian");

// PAPARKAN PENCAPAIAN SETIAP PEMAIN
function paparkanPencapaian() {
    paparanPencapaian.innerHTML = "";

    if (kemajuanAkhir.length === 0) {
        paparanPencapaian.textContent =
            "Tiada rekod pemain ditemui.";
        return;
    }

    kemajuanAkhir.forEach((pemain, index) => {
        const kad = document.createElement("div");
        kad.className = "ending-player-card";

        kad.innerHTML = `
            <h3>🎮 ${pemain.nama}</h3>
            <p>📍 Kedudukan akhir: Petak ${pemain.kedudukan}</p>
            <p>⭐ Jumlah mata: ${pemain.mata}</p>
            <p>💰 Wang simulasi: RM${pemain.wang}</p>
            <p class="ending-success">✨ Pengembaraan berjaya diselesaikan!</p>
        `;

        paparanPencapaian.appendChild(kad);
    });
}

// MAIN SEMULA DENGAN PEMAIN YANG SAMA
function mainSemula() {
    const rekodBaharu = kemajuanAkhir.map(pemain => ({
        nama: pemain.nama,
        kedudukan: 0,
        mata: 0,
        wang: 0
    }));

    localStorage.setItem(
        "kemajuanPemain",
        JSON.stringify(rekodBaharu)
    );
    localStorage.removeItem("sejarahPengembaraan");

    window.location.href = "gameboard.html";
}

// DAFTAR KUMPULAN BAHARU
function tukarPemain() {
    localStorage.removeItem("senaraiPemain");
    localStorage.removeItem("kemajuanPemain");
    localStorage.removeItem("kodPetakSemasa");
    localStorage.removeItem("giliranPemain");
    localStorage.removeItem("sejarahPengembaraan");

    window.location.href = "register.html";
}

// MULA PAPARAN & AUDIO
paparkanPencapaian();
mainkanAudioEnding();