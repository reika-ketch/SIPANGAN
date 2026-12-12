function ambilSemuaPasar() {
  const data = window.getPasar() || [];
  return data.slice().sort((a, b) => {
    const namaA = (a && a.nama ? String(a.nama) : "").toLowerCase();
    const namaB = (b && b.nama ? String(b.nama) : "").toLowerCase();
    if (namaA < namaB) return -1;
    if (namaA > namaB) return 1;
    return 0;
  });
}

function ambilPasarById(id) {
  const data = window.getPasar() || [];
  return data.find((item) => item.id === id) || null;
}

function simpanPasarBaru(dataObj) {
  const hasilValidasi = window.validatePasarForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.addPasar(dataObj);
  return { success: true, message: "Pasar berhasil ditambahkan" };
}

function perbaruiPasar(id, dataObj) {
  const hasilValidasi = window.validatePasarForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.updatePasar(id, dataObj);
  return { success: true, message: "Pasar berhasil diperbarui" };
}

function hapusPasarData(id) {
  const semuaHarga = window.getHarga() || [];
  const adaRelasi = semuaHarga.some((harga) => harga && harga.pasarId === id);
  if (adaRelasi) {
    return {
      success: false,
      message: "Gagal menghapus. Pasar ini sudah memiliki data pencatatan harga."
    };
  }
  window.deletePasar(id);
  return { success: true, message: "Pasar berhasil dihapus" };
}

function filterDanCariPasar(keyword, kecamatan, status) {
  const data = window.deepClone(ambilSemuaPasar());
  const keywordLower = keyword ? String(keyword).toLowerCase().trim() : "";
  const kecamatanFilter = kecamatan && kecamatan !== "Semua" ? kecamatan : null;
  const statusFilter = status && status !== "Semua" ? status : null;

  return data.filter((item) => {
    if (!item) return false;

    if (keywordLower) {
      const nama = item.nama ? String(item.nama).toLowerCase() : "";
      const alamat = item.alamat ? String(item.alamat).toLowerCase() : "";
      if (!nama.includes(keywordLower) && !alamat.includes(keywordLower)) {
        return false;
      }
    }

    if (kecamatanFilter && item.kecamatan !== kecamatanFilter) {
      return false;
    }

    if (statusFilter && item.status !== statusFilter) {
      return false;
    }

    return true;
  });
}

function ambilDaftarKecamatan() {
  const data = window.getPasar() || [];
  const setKecamatan = new Set();
  data.forEach((item) => {
    if (item && item.kecamatan) {
      setKecamatan.add(item.kecamatan);
    }
  });
  return Array.from(setKecamatan).sort((a, b) => {
    const aLower = a.toLowerCase();
    const bLower = b.toLowerCase();
    if (aLower < bLower) return -1;
    if (aLower > bLower) return 1;
    return 0;
  });
}

if (typeof window !== "undefined") {
  window.ambilSemuaPasar = ambilSemuaPasar;
  window.ambilPasarById = ambilPasarById;
  window.simpanPasarBaru = simpanPasarBaru;
  window.perbaruiPasar = perbaruiPasar;
  window.hapusPasarData = hapusPasarData;
  window.filterDanCariPasar = filterDanCariPasar;
  window.ambilDaftarKecamatan = ambilDaftarKecamatan;
}