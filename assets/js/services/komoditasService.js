function ambilSemuaKomoditas() {
  const data = window.getKomoditas() || [];
  return data.slice().sort((a, b) => {
    const namaA = (a && a.nama ? String(a.nama) : "").toLowerCase();
    const namaB = (b && b.nama ? String(b.nama) : "").toLowerCase();
    if (namaA < namaB) return -1;
    if (namaA > namaB) return 1;
    return 0;
  });
}

function ambilKomoditasById(id) {
  const data = window.getKomoditas() || [];
  return data.find((item) => item.id === id) || null;
}

function simpanKomoditasBaru(dataObj) {
  const hasilValidasi = window.validateKomoditasForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.addKomoditas(dataObj);
  return { success: true, message: "Komoditas berhasil ditambahkan" };
}

function perbaruiKomoditas(id, dataObj) {
  const hasilValidasi = window.validateKomoditasForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.updateKomoditas(id, dataObj);
  return { success: true, message: "Komoditas berhasil diperbarui" };
}

function hapusKomoditasData(id) {
  const semuaHarga = window.getHarga() || [];
  const adaRelasi = semuaHarga.some((harga) => harga && harga.komoditasId === id);
  if (adaRelasi) {
    return {
      success: false,
      message: "Gagal menghapus. Komoditas ini sudah memiliki data pencatatan harga."
    };
  }
  window.deleteKomoditas(id);
  return { success: true, message: "Komoditas berhasil dihapus" };
}

function filterDanCariKomoditas(keyword, kategori, status) {
  const data = window.deepClone(ambilSemuaKomoditas());
  const keywordLower = keyword ? String(keyword).toLowerCase().trim() : "";
  const kategoriFilter = kategori && kategori !== "Semua" ? kategori : null;
  const statusFilter = status && status !== "Semua" ? status : null;

  return data.filter((item) => {
    if (!item) return false;

    if (keywordLower) {
      const nama = item.nama ? String(item.nama).toLowerCase() : "";
      if (!nama.includes(keywordLower)) {
        return false;
      }
    }

    if (kategoriFilter && item.kategori !== kategoriFilter) {
      return false;
    }

    if (statusFilter && item.status !== statusFilter) {
      return false;
    }

    return true;
  });
}

function ambilDaftarKategori() {
  const data = window.getKomoditas() || [];
  const setKategori = new Set();
  data.forEach((item) => {
    if (item && item.kategori) {
      setKategori.add(item.kategori);
    }
  });
  return Array.from(setKategori).sort((a, b) => {
    const aLower = a.toLowerCase();
    const bLower = b.toLowerCase();
    if (aLower < bLower) return -1;
    if (aLower > bLower) return 1;
    return 0;
  });
}

function ambilKomoditasAktif() {
  const data = window.getKomoditas() || [];
  return data.filter((item) => item && item.status === "Aktif");
}

if (typeof window !== "undefined") {
  window.ambilSemuaKomoditas = ambilSemuaKomoditas;
  window.ambilKomoditasById = ambilKomoditasById;
  window.simpanKomoditasBaru = simpanKomoditasBaru;
  window.perbaruiKomoditas = perbaruiKomoditas;
  window.hapusKomoditasData = hapusKomoditasData;
  window.filterDanCariKomoditas = filterDanCariKomoditas;
  window.ambilDaftarKategori = ambilDaftarKategori;
  window.ambilKomoditasAktif = ambilKomoditasAktif;
}