function ambilSemuaHargaWithRelasi() {
  const semuaHarga = window.getHarga() || [];
  const semuaPasar = window.getPasar() || [];
  const semuaKomoditas = window.getKomoditas() || [];

  const pasarMap = {};
  semuaPasar.forEach((p) => {
    if (p && p.id) pasarMap[p.id] = p;
  });

  const komoditasMap = {};
  semuaKomoditas.forEach((k) => {
    if (k && k.id) komoditasMap[k.id] = k;
  });

  const hasil = semuaHarga.map((h) => {
    const pasar = pasarMap[h.pasarId];
    const komoditas = komoditasMap[h.komoditasId];
    return Object.assign({}, h, {
      namaPasar: pasar ? pasar.nama : "-",
      kecamatan: pasar ? pasar.kecamatan : "-",
      namaKomoditas: komoditas ? komoditas.nama : "-",
      kategori: komoditas ? komoditas.kategori : "-"
    });
  });

  return window.sortArrayOfObjects(hasil, "tanggal", "desc");
}

function ambilHargaById(id) {
  const data = window.getHarga() || [];
  return data.find((item) => item.id === id) || null;
}

function simpanHargaBaru(dataObj) {
  const hasilValidasi = window.validateHargaForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }

  const semuaHarga = window.getHarga() || [];
  const duplikat = semuaHarga.some(
    (h) =>
      h.pasarId === dataObj.pasarId &&
      h.komoditasId === dataObj.komoditasId &&
      h.tanggal === dataObj.tanggal
  );

  if (duplikat) {
    return {
      success: false,
      message: "Data harga untuk pasar, komoditas, dan tanggal ini sudah ada."
    };
  }

  const payload = Object.assign({}, dataObj, { harga: Number(dataObj.harga) });
  window.addHarga(payload);
  return { success: true, message: "Harga berhasil dicatat" };
}

function perbaruiHarga(id, dataObj) {
  const hasilValidasi = window.validateHargaForm(dataObj);
  if (!hasilValidasi.isValid) {
    return {
      success: false,
      message: "Data tidak valid",
      errors: hasilValidasi.errors
    };
  }

  const semuaHarga = window.getHarga() || [];
  const duplikat = semuaHarga.some(
    (h) =>
      h.id !== id &&
      h.pasarId === dataObj.pasarId &&
      h.komoditasId === dataObj.komoditasId &&
      h.tanggal === dataObj.tanggal
  );

  if (duplikat) {
    return {
      success: false,
      message: "Data harga untuk pasar, komoditas, dan tanggal ini sudah ada."
    };
  }

  const payload = Object.assign({}, dataObj, { harga: Number(dataObj.harga) });
  window.updateHarga(id, payload);
  return { success: true, message: "Harga berhasil diperbarui" };
}

function hapusHargaData(id) {
  window.deleteHarga(id);
  return { success: true, message: "Data harga berhasil dihapus" };
}

function filterHarga(params) {
  const data = window.deepClone(ambilSemuaHargaWithRelasi());
  const opsi = params || {};
  const keywordLower = opsi.keyword ? String(opsi.keyword).toLowerCase().trim() : "";
  const kecamatanFilter =
    opsi.kecamatan && opsi.kecamatan !== "Semua" ? opsi.kecamatan : null;
  const kategoriFilter =
    opsi.kategori && opsi.kategori !== "Semua" ? opsi.kategori : null;
  const startDate = opsi.startDate || null;
  const endDate = opsi.endDate || null;

  return data.filter((item) => {
    if (!item) return false;

    if (keywordLower) {
      const namaPasar = item.namaPasar ? String(item.namaPasar).toLowerCase() : "";
      const namaKomoditas = item.namaKomoditas
        ? String(item.namaKomoditas).toLowerCase()
        : "";
      if (!namaPasar.includes(keywordLower) && !namaKomoditas.includes(keywordLower)) {
        return false;
      }
    }

    if (kecamatanFilter && item.kecamatan !== kecamatanFilter) {
      return false;
    }

    if (kategoriFilter && item.kategori !== kategoriFilter) {
      return false;
    }

    if (startDate && item.tanggal < startDate) {
      return false;
    }

    if (endDate && item.tanggal > endDate) {
      return false;
    }

    return true;
  });
}

function ambilRiwayatHarga(komoditasId, pasarId) {
  const data = ambilSemuaHargaWithRelasi();
  const hasilFilter = data.filter((item) => {
    if (!item) return false;
    if (item.komoditasId !== komoditasId) return false;
    if (pasarId && pasarId !== "" && item.pasarId !== pasarId) return false;
    return true;
  });

  return window.sortArrayOfObjects(hasilFilter, "tanggal", "asc");
}

function ambilStatistikDashboard() {
  const pasar = window.getPasar() || [];
  const komoditas = window.getKomoditas() || [];
  const harga = window.getHarga() || [];
  const today = window.getTodayDate ? window.getTodayDate() : new Date().toISOString().slice(0, 10);

  return {
    totalPasar: pasar.length,
    totalKomoditas: komoditas.length,
    totalPencatatan: harga.length,
    updateTerakhir: today
  };
}

if (typeof window !== "undefined") {
  window.ambilSemuaHargaWithRelasi = ambilSemuaHargaWithRelasi;
  window.ambilHargaById = ambilHargaById;
  window.simpanHargaBaru = simpanHargaBaru;
  window.perbaruiHarga = perbaruiHarga;
  window.hapusHargaData = hapusHargaData;
  window.filterHarga = filterHarga;
  window.ambilRiwayatHarga = ambilRiwayatHarga;
  window.ambilStatistikDashboard = ambilStatistikDashboard;
}
