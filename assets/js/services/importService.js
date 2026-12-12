function readSpreadsheetFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("File tidak ditemukan"));
      return;
    }
    if (!window.XLSX) {
      reject(new Error("SheetJS (XLSX) library tidak tersedia"));
      return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
      try {
        const buffer = event.target.result;
        const workbook = window.XLSX.read(buffer, { type: "array", cellDates: false });
        const firstSheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheetName];
        const jsonData = window.XLSX.utils.sheet_to_json(sheet, {
          raw: false,
          dateNF: "yyyy-mm-dd",
          defval: ""
        });
        resolve(jsonData);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = function () {
      reject(new Error("Gagal membaca file"));
    };

    reader.readAsArrayBuffer(file);
  });
}

function normalizeKeyValue(value) {
  if (value === null || value === undefined) return "";
  return String(value).toLowerCase().replace(/\s+/g, " ").trim();
}

function normalizeDateValue(value) {
  if (value === null || value === undefined || value === "") return "";
  const str = String(value).trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return str;
  }

  const dmyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmyMatch) {
    const hari = String(dmyMatch[1]).padStart(2, "0");
    const bulan = String(dmyMatch[2]).padStart(2, "0");
    const tahun = dmyMatch[3];
    return `${tahun}-${bulan}-${hari}`;
  }

  return str;
}

function processImportData(rawDataArray) {
  const validRows = [];
  const invalidRows = [];

  const listPasar = window.getPasar() || [];
  const listKomoditas = window.getKomoditas() || [];
  const listHarga = window.getHarga() || [];

  const pasarMap = {};
  listPasar.forEach((p) => {
    if (p && p.nama) {
      pasarMap[normalizeKeyValue(p.nama)] = p;
    }
  });

  const komoditasMap = {};
  listKomoditas.forEach((k) => {
    if (k && k.nama) {
      komoditasMap[normalizeKeyValue(k.nama)] = k;
    }
  });

  const existingKeys = new Set();
  listHarga.forEach((h) => {
    if (h && h.pasarId && h.komoditasId && h.tanggal) {
      existingKeys.add(`${h.pasarId}|${h.komoditasId}|${h.tanggal}`);
    }
  });

  const seenInFile = new Set();

  if (!Array.isArray(rawDataArray)) {
    return { validRows, invalidRows };
  }

  rawDataArray.forEach((row, index) => {
    const rowNumber = index + 2;
    const alasanList = [];

    const namaPasarRaw =
      row["Pasar"] !== undefined
        ? row["Pasar"]
        : row["Nama Pasar"] !== undefined
        ? row["Nama Pasar"]
        : row["nama_pasar"];

    const namaKomoditasRaw =
      row["Komoditas"] !== undefined ? row["Komoditas"] : row["komoditas"];

    const tanggalRaw =
      row["Tanggal"] !== undefined ? row["Tanggal"] : row["tanggal"];

    const hargaRaw =
      row["Harga"] !== undefined ? row["Harga"] : row["harga"];

    const satuanRaw =
      row["Satuan"] !== undefined ? row["Satuan"] : row["satuan"] || "";

    const catatanRaw =
      row["Catatan"] !== undefined ? row["Catatan"] : row["catatan"] || "";

    const tanggalNormalized = normalizeDateValue(tanggalRaw);

    const pasarObj = pasarMap[normalizeKeyValue(namaPasarRaw)];
    const komoditasObj = komoditasMap[normalizeKeyValue(namaKomoditasRaw)];

    if (!pasarObj) {
      alasanList.push(`Pasar "${namaPasarRaw || "-"}" tidak ditemukan`);
    }

    if (!komoditasObj) {
      alasanList.push(`Komoditas "${namaKomoditasRaw || "-"}" tidak ditemukan`);
    }

    if (!window.isValidDate(tanggalNormalized)) {
      alasanList.push(`Tanggal "${tanggalRaw || "-"}" tidak valid`);
    }

    const hargaNumber = Number(String(hargaRaw).replace(/[^\d.-]/g, ""));
    if (!window.isPositiveNumber(hargaNumber)) {
      alasanList.push(`Harga "${hargaRaw || "-"}" harus angka positif`);
    }

    if (pasarObj && komoditasObj && window.isValidDate(tanggalNormalized)) {
      const compositeKey = `${pasarObj.id}|${komoditasObj.id}|${tanggalNormalized}`;
      if (existingKeys.has(compositeKey)) {
        alasanList.push("Data duplikat (pasar, komoditas, tanggal sudah ada)");
      } else if (seenInFile.has(compositeKey)) {
        alasanList.push("Baris duplikat di dalam file yang diimpor");
      } else {
        seenInFile.add(compositeKey);
      }
    }

    if (alasanList.length > 0) {
      invalidRows.push({
        baris: rowNumber,
        data: row,
        alasan: alasanList.join("; ")
      });
    } else {
      validRows.push({
        pasarId: pasarObj.id,
        komoditasId: komoditasObj.id,
        tanggal: tanggalNormalized,
        harga: hargaNumber,
        satuan: satuanRaw || (komoditasObj.satuan || ""),
        catatan: catatanRaw || ""
      });
    }
  });

  return { validRows, invalidRows };
}

function executeImport(validRows) {
  if (!Array.isArray(validRows)) return 0;

  let berhasil = 0;
  validRows.forEach((row) => {
    try {
      window.addHarga(row);
      berhasil++;
    } catch (err) {
      console.error("Gagal menambahkan data harga:", err);
    }
  });

  return berhasil;
}

if (typeof window !== "undefined") {
  window.importService = {
    readSpreadsheetFile: readSpreadsheetFile,
    processImportData: processImportData,
    executeImport: executeImport
  };
}