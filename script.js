
// ==================================
// 1. NAVIGASI HALAMAN
// ==================================

function masukSebagaiTetamu() {
    localStorage.setItem("modPengguna", "tetamu");
    window.location.href = "pages/homepage.html";
}

function bukaLogin() {
    window.location.href = "pages/login.html";
}

function mulaPermainan() {
    window.location.href = "pages/register.html";
}


// ==================================
// 2. TAMBAH PEMAIN
// ==================================

function tambahPemain() {

    const senarai = document.getElementById("senarai-pemain");
    const mesej = document.getElementById("mesej");

    const jumlah = senarai.querySelectorAll(".nama-pemain").length;

    if (jumlah >= 5) {
        mesej.textContent = "Maksimum hanya 5 orang pemain!";
        return;
    }

    const input = document.createElement("input");

    input.type = "text";
    input.className = "nama-pemain";
    input.placeholder = "Nama Pemain " + (jumlah + 1);

    senarai.appendChild(input);

    kemaskiniJumlah();

    mesej.textContent = "";
}


// ==================================
// 3. BUANG PEMAIN
// ==================================

function buangPemain() {

    const senarai = document.getElementById("senarai-pemain");
    const mesej = document.getElementById("mesej");

    const jumlah = senarai.querySelectorAll(".nama-pemain").length;

    if (jumlah <= 3) {
        mesej.textContent = "Minimum 3 orang pemain diperlukan!";
        return;
    }

    senarai.lastElementChild.remove();

    kemaskiniJumlah();

    mesej.textContent = "";
}


// ==================================
// 4. KEMASKINI JUMLAH PEMAIN
// ==================================

function kemaskiniJumlah() {

    const jumlah = document.querySelectorAll(".nama-pemain").length;

    document.getElementById("jumlah-pemain").textContent =
        "Jumlah pemain: " + jumlah + " orang";
}


// ==================================
// 5. DAFTAR PEMAIN
// ==================================

function daftarPemain() {

    const inputNama = document.querySelectorAll(".nama-pemain");

    const mesej = document.getElementById("mesej");

    let pemain = [];

    inputNama.forEach(input => {

        if (input.value.trim() !== "") {
            pemain.push(input.value.trim());
        }

    });

    if (pemain.length < 3) {
        mesej.textContent =
            "Sila masukkan sekurang-kurangnya 3 nama pemain!";
        return;
    }

    if (pemain.length > 5) {
        mesej.textContent =
            "Maksimum hanya 5 orang pemain!";
        return;
    }

    localStorage.setItem(
        "senaraiPemain",
        JSON.stringify(pemain)
    );

    alert("Pendaftaran berjaya!");

    window.location.href = "gameboard.html";
}
