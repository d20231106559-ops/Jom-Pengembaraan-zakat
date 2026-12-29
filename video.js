
const senaraiVideo = [
    {
        tajuk: "Mudahnya Berzakat | Omar & Hana",
        kategori: "pengenalan",
        namaKategori: "Pengenalan Zakat",
        penerangan: "Kenali kepentingan zakat melalui lagu yang menarik dan mudah diingati.",
        nota: "Zakat merupakan salah satu rukun Islam yang ketiga. Zakat ialah ibadah wajib yang bertujuan menyucikan harta dan membantu golongan yang memerlukan.",
        id: "9uVsjuHV-F8"
    },
    {
        tajuk: "Zakat Fitrah | Pendidikan Islam Tingkatan 3",
        kategori: "fitrah",
        namaKategori: "Zakat Fitrah",
        penerangan: "Pelajari zakat fitrah dan kepentingannya dalam kehidupan umat Islam.",
        nota: "Zakat fitrah wajib ditunaikan oleh umat Islam yang memenuhi syarat. Ia ditunaikan pada bulan Ramadan sehingga sebelum solat sunat Aidilfitri.",
        id: "Bw7Bn9P0qYY"
    },
    {
        tajuk: "Zakat Harta: Jenis dan Syarat",
        kategori: "harta",
        namaKategori: "Zakat Harta",
        penerangan: "Kenali jenis harta yang diwajibkan zakat serta syarat-syaratnya.",
        nota: "Zakat harta melibatkan harta tertentu seperti emas, perak, wang, perniagaan, tanaman dan ternakan apabila memenuhi syarat wajib zakat.",
        id: "rNACJd5g8RE"
    }
];

const videoList = document.getElementById("videoList");
const videoPlayer = document.getElementById("videoPlayer");

function paparkanVideo(kategori = "semua") {
    videoList.innerHTML = "";

    const videoDitapis = senaraiVideo.filter(video =>
        kategori === "semua" || video.kategori === kategori
    );

    videoDitapis.forEach(video => {
        const kad = document.createElement("button");
        kad.className = "video-card";
        kad.type = "button";

        kad.innerHTML = `
            <div class="video-card-icon">▶️</div>
            <div class="video-card-info">
                <span>${video.namaKategori}</span>
                <h3>${video.tajuk}</h3>
                <p>${video.penerangan}</p>
            </div>
            <div class="video-card-arrow">›</div>
        `;

        kad.addEventListener("click", () => {
            pilihVideo(video, kad);
        });

        videoList.appendChild(kad);
    });
}

function pilihVideo(video, kadDipilih) {
    videoPlayer.src =
        "https://www.youtube.com/embed/" + video.id + "?autoplay=1";

    document.getElementById("videoTitle").textContent = video.tajuk;
    document.getElementById("videoCategory").textContent = video.namaKategori;
    document.getElementById("videoDescription").textContent = video.penerangan;
    document.getElementById("videoNote").textContent = video.nota;

    document.querySelectorAll(".video-card").forEach(kad => {
        kad.classList.remove("selected");
    });

    kadDipilih.classList.add("selected");
}

document.querySelectorAll(".video-filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".video-filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        paparkanVideo(button.dataset.filter);
    });
});

paparkanVideo();
