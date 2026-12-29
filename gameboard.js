// ==========================================
// PENGEMBARAAN ZAKAT - GAMEBOARD.JS (FULL AUTO)
// ==========================================

// DAPATKAN SENARAI PEMAIN
const pemain = JSON.parse(
    localStorage.getItem("senaraiPemain")
) || [];

// DAPATKAN GILIRAN PEMAIN
let giliran = Number(
    localStorage.getItem("giliranPemain")
) || 0;

// DAPATKAN REKOD KEMAJUAN
let kemajuan = JSON.parse(
    localStorage.getItem("kemajuanPemain")
);

if (!kemajuan || kemajuan.length !== pemain.length) {
    kemajuan = pemain.map(nama => ({
        nama: nama,
        kedudukan: 0,
        mata: 0,
        wang: 100 // wang pendahuluan
    }));

    simpanKemajuan();
}

// DAPATKAN SEJARAH
let sejarah = JSON.parse(
    localStorage.getItem("sejarahPengembaraan")
) || [];


// ==========================================
// SIMPAN DATA
// ==========================================

function simpanKemajuan() {
    localStorage.setItem(
        "kemajuanPemain",
        JSON.stringify(kemajuan)
    );
}

function simpanSejarah() {
    localStorage.setItem(
        "sejarahPengembaraan",
        JSON.stringify(sejarah)
    );
}


// ==========================================
// PAPARKAN GILIRAN PEMAIN
// ==========================================

function paparkanPemain() {

    const paparanGiliran =
        document.getElementById("pemain-semasa");

    const senaraiPemain =
        document.getElementById("senarai-pemain");

    if (pemain.length === 0) {
        if (paparanGiliran) {
            paparanGiliran.textContent = "Tiada pemain didaftarkan.";
        }
        if (senaraiPemain) {
            senaraiPemain.innerHTML = "Sila daftar pemain terlebih dahulu.";
        }
        return;
    }

    if (paparanGiliran) {
        paparanGiliran.textContent =
            "Sekarang giliran: " + kemajuan[giliran].nama;
    }

    if (senaraiPemain) {
        senaraiPemain.innerHTML = "";

        pemain.forEach((nama, index) => {
            const item = document.createElement("p");
            item.textContent = (index === giliran ? "🎮 " : "👤 ") + nama;
            if (index === giliran) {
                item.className = "pemain-aktif";
            }
            senaraiPemain.appendChild(item);
        });
    }

    const namaBergerak = document.getElementById("nama-pemain-bergerak");
    if (namaBergerak) {
        namaBergerak.textContent = "Giliran: " + kemajuan[giliran].nama;
    }

    paparkanKemajuan();
}


// ==========================================
// PAPARKAN KEMAJUAN
// ==========================================

function paparkanKemajuan() {

    const rekod = document.getElementById("rekod-kemajuan");
    if (!rekod) return;

    rekod.innerHTML = "";

    kemajuan.forEach(p => {

        const peratus = Math.round(
            (p.kedudukan / 29) * 100
        );

        const kad = document.createElement("div");

        kad.className = "rekod-pemain";

        kad.innerHTML = `
            <h3>🎮 ${p.nama}</h3>

            <div class="progress-info">
                <span>📍 Petak ${p.kedudukan} / 29</span>
                <span class="progress-percentage">
                    ${peratus}% selesai
                </span>
            </div>

            <div class="progress-track">
                <div class="progress-fill"
                    style="width: ${peratus}%">
                </div>
            </div>

            <div class="progress-info">
                <span>⭐ ${p.mata} mata</span>
                <span>💰 RM${p.wang}</span>
            </div>
        `;

        rekod.appendChild(kad);
    });
}


// ==========================================
// BUKA CABARAN & AUTO GERAK (1–29)
// ==========================================

function bukaCabaran() {

    const inputKod = document.getElementById("kod-petak");
    const mesej = document.getElementById("mesej-kod");
    const kod = inputKod.value.trim();

    if (pemain.length === 0) {
        mesej.textContent = "Sila daftar pemain terlebih dahulu!";
        return;
    }

    if (kod === "") {
        mesej.textContent = "Sila masukkan nombor petak (1 hingga 29)!";
        return;
    }

    const nomborPetak = Number(kod);

    if (!Number.isInteger(nomborPetak) || nomborPetak < 1 || nomborPetak > 29) {
        mesej.textContent = "Kod tidak sah! Sila masukkan nombor 1 hingga 29.";
        return;
    }

    const pemainAktif = kemajuan[giliran];

    if (!pemainAktif || pemainAktif.kedudukan >= 29) {
        mesej.textContent = "Pemain ini telah tamat pengembaraan!";
        return;
    }

    // AUTO GERAK & KIRA LANGKAH DADU
    const kedudukanAsal = Number(pemainAktif.kedudukan || 0);
    const bezaLangkah = nomborPetak - kedudukanAsal;
    pemainAktif.kedudukan = nomborPetak;

    // AUTO REKOD SEJARAH
    sejarah.push({
        nama: pemainAktif.nama,
        dari: kedudukanAsal,
        ke: nomborPetak,
        dadu: bezaLangkah > 0 ? bezaLangkah : 0
    });

    // Simpan data pemain & sejarah
    simpanKemajuan();
    simpanSejarah();

    localStorage.setItem("giliranPemain", giliran);
    localStorage.setItem("kodPetakSemasa", String(nomborPetak));

    // Buka halaman cabaran
    window.location.href = "challenge.html?code=" + nomborPetak;
}


// ==========================================
// GERAKKAN PEMAIN BERDASARKAN DADU (OPTIONAL)
// ==========================================

function gerakkanPemain() {

    const inputDadu = document.getElementById("nombor-dadu");
    const dadu = Number(inputDadu.value);
    const mesej = document.getElementById("mesej-pergerakan");

    if (!Number.isInteger(dadu) || dadu < 1 || dadu > 6) {
        mesej.textContent = "Sila masukkan nombor dadu antara 1 hingga 6.";
        return;
    }

    const pemainAktif = kemajuan[giliran];

    if (!pemainAktif || pemainAktif.kedudukan >= 29) {
        mesej.textContent = "Pemain ini telah sampai ke destinasi!";
        return;
    }

    const kedudukanAsal = pemainAktif.kedudukan;

    // GERAKKAN PEMAIN
    pemainAktif.kedudukan = Math.min(
        pemainAktif.kedudukan + dadu,
        29
    );

    // REKOD SEJARAH
    sejarah.push({
        nama: pemainAktif.nama,
        dari: kedudukanAsal,
        ke: pemainAktif.kedudukan,
        dadu: dadu
    });

    simpanKemajuan();
    simpanSejarah();
    kemaskiniDashboard();

    mesej.textContent =
        pemainAktif.nama +
        " telah bergerak ke petak " +
        pemainAktif.kedudukan + "!";

    inputDadu.value = "";

    // SEMAK SEMUA PEMAIN
    const semuaSelesai = kemajuan.every(
        p => p.kedudukan >= 29
    );

    if (semuaSelesai) {
        window.location.href = "ending.html";
        return;
    }

    // TUKAR GILIRAN
    pemainSeterusnya();
}


// ==========================================
// TUKAR GILIRAN PEMAIN
// ==========================================

function pemainSeterusnya() {

    if (pemain.length === 0) return;

    for (let i = 0; i < pemain.length; i++) {

        giliran = (giliran + 1) % pemain.length;

        if (kemajuan[giliran].kedudukan < 29) {

            localStorage.setItem(
                "giliranPemain",
                giliran
            );

            paparkanPemain();

            return;
        }
    }

    window.location.href = "ending.html";
}


// ==========================================
// PAPARKAN STATISTIK KUMPULAN
// ==========================================

function paparkanStatistik() {

    const statistik = document.getElementById("statistik-kumpulan");
    if (!statistik) return;

    const jumlahPemain = kemajuan.length;

    const pemainSelesai = kemajuan.filter(
        p => p.kedudukan >= 29
    ).length;

    const jumlahPetak = kemajuan.reduce(
        (jumlah, p) => jumlah + p.kedudukan,
        0
    );

    statistik.innerHTML = `
        <p>👥 Jumlah pemain: ${jumlahPemain}</p>
        <p>🏁 Pemain selesai: ${pemainSelesai} / ${jumlahPemain}</p>
        <p>👣 Jumlah kedudukan petak: ${jumlahPetak}</p>
    `;
}


// ==========================================
// PAPARKAN LENCANA PEMAIN
// ==========================================

function paparkanLencana() {

    const paparan = document.getElementById("lencana-pemain");
    if (!paparan) return;

    paparan.innerHTML = "";

    kemajuan.forEach(p => {

        let lencana = [];

        if (p.kedudukan >= 1) {
            lencana.push("🌱 Pengembara Baharu");
        }

        if (p.kedudukan >= 10) {
            lencana.push("⭐ Pengembara Cekal");
        }

        if (p.kedudukan >= 20) {
            lencana.push("🏅 Penjelajah Zakat");
        }

        if (p.kedudukan >= 29) {
            lencana.push("👑 Penamat Pengembaraan");
        }

        const kad = document.createElement("div");

        kad.className = "rekod-pemain";

        kad.innerHTML = `
            <h3>🎮 ${p.nama}</h3>
            <p>
                ${lencana.length > 0
                    ? lencana.join(" · ")
                    : "Belum memperoleh lencana. Mulakan pengembaraan!"}
            </p>
        `;

        paparan.appendChild(kad);
    });
}


// ==========================================
// PAPARKAN SEJARAH PENGEMBARAAN
// ==========================================

function paparkanSejarah() {

    const paparan = document.getElementById("sejarah-pengembaraan");
    if (!paparan) return;

    paparan.innerHTML = "";

    if (sejarah.length === 0) {
        paparan.textContent = "Belum ada rekod pergerakan.";
        return;
    }

    sejarah.slice().reverse().forEach(rekod => {

        const item = document.createElement("p");

        if (String(rekod.dadu).includes("Penalti")) {
            item.textContent =
                "⚠️ " + rekod.nama +
                " undur dari petak " + rekod.dari +
                " ke petak " + rekod.ke +
                " (" + rekod.dadu + ")";
        } else {
            item.textContent =
                "🎲 " + rekod.nama +
                " bergerak dari petak " + rekod.dari +
                " ke petak " + rekod.ke +
                " (Dadu: " + rekod.dadu + ")";
        }

        paparan.appendChild(item);
    });
}


// ==========================================
// KEMAS KINI DASHBOARD
// ==========================================

function kemaskiniDashboard() {

    paparkanStatistik();
    paparkanLencana();
    paparkanSejarah();
}


// ==========================================
// MULAKAN PAPARAN
// ==========================================

if (pemain.length > 0) {

    if (kemajuan[giliran].kedudukan >= 29) {
        pemainSeterusnya();
    } else {
        paparkanPemain();
    }

} else {
    paparkanPemain();
}

kemaskiniDashboard();