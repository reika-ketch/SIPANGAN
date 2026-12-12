function ambilSemuaSatuan() {
  const data = window.getSatuan() || [];
  return data.slice().sort((a, b) => {
    const namaA = (a && a.nama ? String(a.nama) : "").toLowerCase();
    const namaB = (b && b.nama ? String(b.nama) : "").toLowerCase();
    if (namaA < namaB) return -1;
    if (namaA > namaB) return 1;
    return 0;
  });
}

function ambilSatuanById(id) {
  const data = window.getSatuan() || [];
  return data.find((item) => item.id === id) || null;
}

function simpanSatuanBaru(dataObj) {
  const hasilValidasi = window.validateSatuanForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.addSatuan(dataObj);
  return { success: true, message: "Satuan berhasil ditambahkan" };
}

function perbaruiSatuan(id, dataObj) {
  const hasilValidasi = window.validateSatuanForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }
  window.updateSatuan(id, dataObj);
  return { success: true, message: "Satuan berhasil diperbarui" };
}

function hapusSatuanData(id) {
  const satuanTarget = ambilSatuanById(id);
  if (!satuanTarget) {
    return { success: false, message: "Satuan tidak ditemukan" };
  }

  const simbolTarget = satuanTarget.simbol ? String(satuanTarget.simbol).toLowerCase() : "";
  const namaTarget = satuanTarget.nama ? String(satuanTarget.nama).toLowerCase() : "";

  const semuaHarga = window.getHarga() || [];
  const adaRelasi = semuaHarga.some((harga) => {
    if (!harga || !harga.satuan) return false;
    const satuanHarga = String(harga.satuan).toLowerCase();
    return satuanHarga === simbolTarget || satuanHarga === namaTarget;
  });

  if (adaRelasi) {
    return {
      success: false,
      message: "Gagal menghapus. Satuan ini sudah digunakan pada data pencatatan harga."
    };
  }

  window.deleteSatuan(id);
  return { success: true, message: "Satuan berhasil dihapus" };
}

function filterDanCariSatuan(keyword) {
  const data = window.deepClone(ambilSemuaSatuan());
  const keywordLower = keyword ? String(keyword).toLowerCase().trim() : "";

  if (!keywordLower) return data;

  return data.filter((item) => {
    if (!item) return false;
    const nama = item.nama ? String(item.nama).toLowerCase() : "";
    const simbol = item.simbol ? String(item.simbol).toLowerCase() : "";
    return nama.includes(keywordLower) || simbol.includes(keywordLower);
  });
}

function ambilSatuanUntukDropdown() {
  const data = ambilSemuaSatuan();
  return data.map((item) => ({
    value: item.simbol,
    label: `${item.nama} (${item.simbol})`
  }));
}

if (typeof window !== "undefined") {
  window.ambilSemuaSatuan = ambilSemuaSatuan;
  window.ambilSatuanById = ambilSatuanById;
  window.simpanSatuanBaru = simpanSatuanBaru;
  window.perbaruiSatuan = perbaruiSatuan;
  window.hapusSatuanData = hapusSatuanData;
  window.filterDanCariSatuan = filterDanCariSatuan;
  window.ambilSatuanUntukDropdown = ambilSatuanUntukDropdown;
}