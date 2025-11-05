// === DATA UTAMA ===
const dataPerumahan = {
  sewa: [
    {
      nama: "Kos Hijau Gowa",
      harga: "Rp 2.000.000 / 6 bulan",
      gambar: [
        "https://i.ibb.co/bb6wS0m/kos1.jpg",
        "https://i.ibb.co/ZmM9G0H/kos2.jpg",
        "https://i.ibb.co/FhgQpxB/kos3.jpg"
      ],
      deskripsi: "Kamar kos nyaman dekat kampus UIN. Ada Wi-Fi, dapur, dan parkiran.",
      wa: "6281234567890"
    },
    {
      nama: "Kos Mahasiswa Amanah",
      harga: "Rp 1.500.000 / 6 bulan",
      gambar: [
        "https://i.ibb.co/6nPpJxQ/kos4.jpg",
        "https://i.ibb.co/dfgM3D2/kos5.jpg",
        "https://i.ibb.co/Jxv9j3z/kos6.jpg"
      ],
      deskripsi: "Kos khusus mahasiswa. Lokasi strategis, dekat warung & kampus.",
      wa: "6282299998888"
    }
  ],
  jual: [
    {
      nama: "Perumahan Green Valley",
      harga: "Rp 450.000.000",
      gambar: [
        "https://i.ibb.co/m6xT9qV/house1.jpg",
        "https://i.ibb.co/hLMt6Jq/house2.jpg",
        "https://i.ibb.co/n0LmV4n/house3.jpg"
      ],
      deskripsi: "Rumah siap huni 2 lantai di Gowa, desain klasik-modern, lokasi strategis.",
      wa: "6282122233344"
    },
    {
      nama: "Gowa Heritage Residence",
      harga: "Rp 600.000.000",
      gambar: [
        "https://i.ibb.co/wLmv9Ty/house4.jpg",
        "https://i.ibb.co/whZPCDp/house5.jpg",
        "https://i.ibb.co/jDQjRjS/house6.jpg"
      ],
      deskripsi: "Hunian elegan bernuansa tradisional-modern. Tersedia taman dan garasi.",
      wa: "6285177776666"
    }
  ]
};

// === FUNGSI TAMPILKAN DAFTAR ===
function tampilkanDaftar(tipe) {
  const pilihan = document.getElementById("pilihan");
  const list = document.getElementById("perumahan-list");

  pilihan.classList.add("hidden");
  list.classList.remove("hidden");

  list.innerHTML = `<div class="card-container"></div>`;
  const container = list.querySelector(".card-container");

  dataPerumahan[tipe].forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.gambar[0]}" alt="${item.nama}">
      <div class="card-content">
        <h3>${item.nama}</h3>
        <p>${item.harga}</p>
        <button onclick="tampilkanDetail('${tipe}', ${index})">Lihat Detail</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// === DETAIL RUMAH ===
function tampilkanDetail(tipe, index) {
  const item = dataPerumahan[tipe][index];
  const list = document.getElementById("perumahan-list");
  const detail = document.getElementById("detail-rumah");

  list.classList.add("hidden");
  detail.classList.remove("hidden");

  detail.innerHTML = `
    <div class="detail">
      <h2>${item.nama}</h2>
      <p><strong>Harga:</strong> ${item.harga}</p>
      <p>${item.deskripsi}</p>
      <div>
        ${item.gambar.map(src => `<img src="${src}" alt="gambar rumah">`).join("")}
      </div>
      <button onclick="hubungiPemilik('${item.wa}')">💬 Saya Mau Ini</button>
      <button onclick="kembali()">← Kembali</button>
    </div>
  `;
}

// === HUBUNGI VIA WHATSAPP ===
function hubungiPemilik(nomor) {
  const pesan = encodeURIComponent("Halo, saya tertarik dengan rumah/kos Anda di Gowa Heritage Residence.");
  window.open(`https://wa.me/${nomor}?text=${pesan}`, "_blank");
}

// === KEMBALI KE LIST ===
function kembali() {
  document.getElementById("detail-rumah").classList.add("hidden");
  document.getElementById("perumahan-list").classList.remove("hidden");
}

// === EVENT BUTTON DI HALAMAN UTAMA ===
document.getElementById("btnSewa").addEventListener("click", () => tampilkanDaftar("sewa"));
document.getElementById("btnJual").addEventListener("click", () => tampilkanDaftar("jual"));
