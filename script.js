document.addEventListener("DOMContentLoaded", function () {
  const fakultasSelect = document.getElementById("fakultas");
  const prodiSelect = document.getElementById("prodi");

  const dataProdi = {
    "Fakultas Ekonomi & Bisnis": ["Manajemen", "Akuntansi", "Ekonomi Pembangunan"],
    "Fakultas Hukum": ["Ilmu Hukum"],
    "Fakultas Ilmu Sosial & Ilmu Politik": ["Administrasi Negara", "Administrasi Niaga", "Ilmu Komunikasi", "Hubungan Internasional"],
    "Fakultas Teknik": ["Teknik Sipil", "Teknik Mesin", "Teknik Industri", "Teknik Informatika", "Teknik Elektro", "Arsitektur"],
    "Fakultas Ilmu Budaya": ["Sastra Inggris", "Sastra Jepang"],
    "Fakultas Psikologi": ["Psikologi"],
    "Fakultas Vokasi": ["Teknik Industri Pertanian", "Teknik Listrik Industri", "Teknik Manufaktur"],
  };

  // isi dropdown fakultas
  Object.keys(dataProdi).forEach((fak) => {
    const option = document.createElement("option");
    option.value = fak;
    option.textContent = fak;
    fakultasSelect.appendChild(option);
  });

  // saat fakultas berubah → isi prodi
  fakultasSelect.addEventListener("change", function () {
    const prodis = dataProdi[this.value] || [];
    prodiSelect.innerHTML = '<option value="">-- Pilih Program Studi --</option>';
    prodis.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      prodiSelect.appendChild(opt);
    });
  });

  // event submit
  document.getElementById("formPendaftaran").addEventListener("submit", function (e) {
    e.preventDefault();

    const foto = document.getElementById("foto").files[0];
    const ijazah = document.getElementById("ijazah").files[0];
    const suratSehat = document.getElementById("suratSehat").files[0];
    const buktiBayar = document.getElementById("buktiBayar").files[0];
    const ktp = document.getElementById("ktp").files[0];

    const hasilDiv = document.getElementById("hasil");

    const filePreview = (file) => {
      if (!file) return "";
      if (file.type.startsWith("image/")) {
        return `<img src="${URL.createObjectURL(file)}" width="120">`;
      } else {
        return `<a href="${URL.createObjectURL(file)}" target="_blank">${file.name}</a>`;
      }
    };

    hasilDiv.innerHTML = `
      <h3>Data Pendaftaran Mahasiswa Baru</h3>
      <p><b>Nama:</b> ${document.getElementById("nama").value}</p>
      <p><b>NIK:</b> ${document.getElementById("nik").value}</p>
      <p><b>TTL:</b> ${document.getElementById("ttl").value}</p>
      <p><b>Jenis Kelamin:</b> ${document.getElementById("jk").value}</p>
      <p><b>Agama:</b> ${document.getElementById("agama").value}</p>
      <p><b>Alamat:</b> ${document.getElementById("alamat").value}</p>
      <p><b>Email:</b> ${document.getElementById("email").value}</p>
      <p><b>No. Telepon:</b> ${document.getElementById("telepon").value}</p>
      <p><b>Asal Sekolah:</b> ${document.getElementById("asalSekolah").value}</p>
      <p><b>Tahun Lulus:</b> ${document.getElementById("tahunLulus").value}</p>
      <p><b>Fakultas:</b> ${fakultasSelect.value}</p>
      <p><b>Program Studi:</b> ${prodiSelect.value}</p>
      <p><b>Foto 3x4:</b><br>${filePreview(foto)}</p>
      <p><b>Ijazah:</b><br>${filePreview(ijazah)}</p>
      <p><b>Surat Keterangan Sehat:</b><br>${filePreview(suratSehat)}</p>
      <p><b>Bukti Pembayaran:</b><br>${filePreview(buktiBayar)}</p>
      <p><b>KTP:</b><br>${filePreview(ktp)}</p>
    `;
  });
});
