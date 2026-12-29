// ======================================
// KALKULATOR PENGIRAAN ZAKAT
// ======================================

function kemaskiniPilihan() {

    const jenis = document.getElementById("jenisZakat").value;
    const ruang = document.getElementById("ruangInput");

    let kandungan = "";

    if (jenis === "fitrah") {

        kandungan = `
            <label for="bilanganOrang">Bilangan orang (termasuk diri sendiri):</label>
            <input type="number" id="bilanganOrang" min="1" step="1"
                   placeholder="Contoh: 5">

            <label for="kadarFitrah">Pilih kadar zakat fitrah (RM):</label>
            <select id="kadarFitrah">
                <option value="7">Beras Tempatan / Standard — RM 7.00 / orang</option>
                <option value="14">Beras Wangi / Import — RM 14.00 / orang</option>
                <option value="21">Beras Basmati / Premium — RM 21.00 / orang</option>
                <option value="beras">Sukatan Beras (2.7 kg / orang)</option>
            </select>

            <p class="calculator-info">
                *Nota: Kadar tunai (RM) berubah setiap tahun mengikut pengumuman rasmi Majlis Agama Islam Negeri masing-masing.
            </p>
        `;

    } else if (jenis === "tanaman") {

        kandungan = `
            <label for="beratTanaman">Jumlah hasil tanaman (kg):</label>
            <input type="number" id="beratTanaman" min="0"
                   step="any" placeholder="Contoh: 1300">

            <label for="hargaSekilo">Harga pasaran per kg (RM) — pilihan untuk kira jumlah RM:</label>
            <input type="number" id="hargaSekilo" min="0"
                   step="any" placeholder="Contoh: 2.50">

            <label for="kadarTanaman">Jenis pengairan:</label>
            <select id="kadarTanaman">
                <option value="0.10">Air hujan atau aliran sungai (10%)</option>
                <option value="0.05">Pengairan berkos (5%)</option>
            </select>

            <p class="calculator-info">
                Nisab tanaman: 1,300 kg.
            </p>
        `;

    } else if (
        jenis === "emas" ||
        jenis === "perak" ||
        jenis === "matawang" ||
        jenis === "perniagaan" ||
        jenis === "pendapatan" ||
        jenis === "galian" ||
        jenis === "rikaz"
    ) {

        let label = "Masukkan nilai (RM):";
        let kadar = "2.5%";

        if (jenis === "emas") {
            label = "Masukkan nilai emas (RM):";
        } else if (jenis === "perak") {
            label = "Masukkan nilai perak (RM):";
        } else if (jenis === "matawang") {
            label = "Masukkan jumlah mata wang (RM):";
        } else if (jenis === "perniagaan") {
            label = "Masukkan nilai harta perniagaan (RM):";
        } else if (jenis === "pendapatan") {
            label = "Masukkan jumlah pendapatan setahun (RM):";
        } else if (jenis === "galian") {
            label = "Masukkan nilai hasil galian (RM):";
        } else if (jenis === "rikaz") {
            label = "Masukkan nilai rikaz (RM):";
            kadar = "20%";
        }

        if (jenis === "rikaz") {
            kandungan = `
                <label for="nilaiHarta">${label}</label>
                <input type="number" id="nilaiHarta" min="0"
                       step="any" placeholder="Contoh: 5000">

                <p class="calculator-info">
                    Kadar zakat rikaz: 20% atau 1/5.
                    Tidak disyaratkan cukup haul.
                </p>
            `;
        } else {
            kandungan = `
                <label for="nilaiHarta">${label}</label>
                <input type="number" id="nilaiHarta" min="0"
                       step="any" placeholder="Masukkan nilai">

                <p class="calculator-info">
                    Kadar pengiraan: ${kadar}.
                    Pastikan telah memenuhi syarat nisab dan haul yang berkaitan.
                </p>
            `;
        }

    } else if (jenis === "ternakan") {

        kandungan = `
            <div class="calculator-info">
                <strong>Pengiraan zakat haiwan ternakan</strong>
                <p>
                    Nisab dan kadar zakat berbeza mengikut jenis
                    dan bilangan haiwan ternakan.
                </p>
                <p>
                    Sila rujuk jadual zakat haiwan ternakan
                    dalam Nota Zakat.
                </p>
                <a href="nota.html#harta">Buka Nota Zakat →</a>
            </div>
        `;

    }

    ruang.innerHTML = kandungan;

    document.getElementById("hasilPengiraan").innerHTML =
        "<p>Masukkan maklumat dan tekan Kira Zakat.</p>";
}


// ======================================
// FUNGSI KIRA ZAKAT
// ======================================

function kiraZakat() {

    const jenis = document.getElementById("jenisZakat").value;
    const hasil = document.getElementById("hasilPengiraan");

    let jumlah = 0;
    let penerangan = "";

    if (jenis === "ternakan") {
        hasil.innerHTML = `
            <h3>Rujuk Jadual Zakat Ternakan</h3>
            <p>
                Kadar zakat ditentukan berdasarkan jenis,
                bilangan dan umur haiwan ternakan.
            </p>
            <a href="nota.html#harta">Lihat Nota Zakat →</a>
        `;
        return;
    }

    if (jenis === "fitrah") {

        const bilangan = Number(
            document.getElementById("bilanganOrang").value
        );
        const pilihan = document.getElementById("kadarFitrah").value;

        if (!Number.isInteger(bilangan) || bilangan <= 0) {
            alert("Sila masukkan bilangan orang yang betul.");
            return;
        }

        if (pilihan === "beras") {
            jumlah = bilangan * 2.7;

            penerangan = `
                <p>Bilangan orang: ${bilangan}</p>
                <p>Kadar setiap orang: 2.7 kg beras (1 gantang Baghdad)</p>
                <h3>Jumlah zakat fitrah: ${jumlah.toFixed(2)} kg beras</h3>
            `;
        } else {
            const kadarRM = Number(pilihan);
            jumlah = bilangan * kadarRM;

            penerangan = `
                <p>Bilangan orang: ${bilangan}</p>
                <p>Kadar dipilih: RM ${kadarRM.toFixed(2)} / orang</p>
                <p>Pengiraan: ${bilangan} × RM ${kadarRM.toFixed(2)}</p>
                <h3>Jumlah perlu dibayar: RM ${jumlah.toLocaleString("ms-MY", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}</h3>
                <p style="font-size:0.85rem; color:#6b7280;">
                    *Sila semak kadar rasmi negeri anda di portal e-Zakat bagi tahun semasa.
                </p>
            `;
        }

    } else if (jenis === "tanaman") {

        const berat = Number(
            document.getElementById("beratTanaman").value
        );
        const hargaSekilo = Number(
            document.getElementById("hargaSekilo").value
        );
        const kadar = Number(
            document.getElementById("kadarTanaman").value
        );

        if (!Number.isFinite(berat) || berat <= 0) {
            alert("Sila masukkan jumlah hasil tanaman yang betul.");
            return;
        }

        const nisab = 1300;

        if (berat < nisab) {
            hasil.innerHTML = `
                <h3>Belum mencapai nisab</h3>
                <p>Jumlah hasil: ${berat.toLocaleString("ms-MY")} kg</p>
                <p>Nisab zakat tanaman: 1,300 kg.</p>
                <p>Tidak diwajibkan zakat.</p>
            `;
            return;
        }

        jumlah = berat * kadar;

        let tambahanRM = "";
        if (Number.isFinite(hargaSekilo) && hargaSekilo > 0) {
            const nilaiRM = jumlah * hargaSekilo;
            tambahanRM = `
                <h3>Jumlah perlu dibayar: RM ${nilaiRM.toLocaleString("ms-MY", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}</h3>
            `;
        }

        penerangan = `
            <p>Jumlah hasil tanaman: ${berat.toLocaleString("ms-MY")} kg</p>
            <p>Kadar zakat: ${(kadar * 100).toFixed(0)}%</p>
            <p>Pengiraan: ${berat} kg × ${(kadar * 100).toFixed(0)}%</p>
            <h3>Jumlah zakat (hasil): ${jumlah.toLocaleString("ms-MY")} kg</h3>
            ${tambahanRM}
        `;

    } else {

        const nilai = Number(
            document.getElementById("nilaiHarta").value
        );

        if (!Number.isFinite(nilai) || nilai <= 0) {
            alert("Sila masukkan nilai yang betul.");
            return;
        }

        let kadar = 0.025;
        let namaKadar = "2.5%";

        if (jenis === "rikaz") {
            kadar = 0.20;
            namaKadar = "20%";
        }

        jumlah = nilai * kadar;

        let tambahanBulanan = "";
        if (jenis === "pendapatan") {
            const bulanan = jumlah / 12;
            tambahanBulanan = `
                <p style="color:#184a31; font-weight:bold;">
                    (Anggaran potongan bulanan: RM ${bulanan.toLocaleString("ms-MY", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })} / bulan)
                </p>
            `;
        }

        penerangan = `
            <p>Nilai harta: RM ${nilai.toLocaleString("ms-MY", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}</p>
            <p>Kadar zakat: ${namaKadar}</p>
            <p>Pengiraan: RM ${nilai.toLocaleString("ms-MY")} × ${namaKadar}</p>
            <h3>Jumlah perlu dibayar: RM ${jumlah.toLocaleString("ms-MY", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}</h3>
            ${tambahanBulanan}
        `;
    }

    hasil.innerHTML = `
        <div class="hasil-berjaya">
            <h3>Hasil Pengiraan Zakat</h3>
            ${penerangan}
        </div>
    `;
}


// Paparkan pilihan pertama apabila halaman dibuka
kemaskiniPilihan();