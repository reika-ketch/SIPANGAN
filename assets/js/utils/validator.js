function isRequired(value) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

function isPositiveNumber(value) {
  if (value === null || value === undefined || value === "") return false;
  const num = Number(value);
  return !isNaN(num) && isFinite(num) && num > 0;
}

function isValidDate(dateString) {
  if (!dateString || typeof dateString !== "string") return false;
  const parts = dateString.split("-");
  if (parts.length !== 3) return false;
  const [tahunStr, bulanStr, hariStr] = parts;
  if (tahunStr.length !== 4 || bulanStr.length !== 2 || hariStr.length !== 2) return false;
  const tahun = parseInt(tahunStr, 10);
  const bulan = parseInt(bulanStr, 10);
  const hari = parseInt(hariStr, 10);
  if (isNaN(tahun) || isNaN(bulan) || isNaN(hari)) return false;
  if (bulan < 1 || bulan > 12) return false;
  if (hari < 1 || hari > 31) return false;
  const dateObj = new Date(tahun, bulan - 1, hari);
  return (
    dateObj.getFullYear() === tahun &&
    dateObj.getMonth() === bulan - 1 &&
    dateObj.getDate() === hari
  );
}

function validatePasarForm(dataObj) {
  const errors = {};
  const data = dataObj || {};
  if (!isRequired(data.nama)) errors.nama = "Nama pasar wajib diisi";
  if (!isRequired(data.alamat)) errors.alamat = "Alamat wajib diisi";
  if (!isRequired(data.kecamatan)) errors.kecamatan = "Kecamatan wajib dipilih";
  if (!isRequired(data.status)) errors.status = "Status wajib dipilih";
  return { isValid: Object.keys(errors).length === 0, errors };
}

function validateKomoditasForm(dataObj) {
  const errors = {};
  const data = dataObj || {};
  if (!isRequired(data.nama)) errors.nama = "Nama komoditas wajib diisi";
  if (!isRequired(data.kategori)) errors.kategori = "Kategori wajib dipilih";
  if (!isRequired(data.satuan)) errors.satuan = "Satuan wajib dipilih";
  if (!isRequired(data.status)) errors.status = "Status wajib dipilih";
  return { isValid: Object.keys(errors).length === 0, errors };
}

function validateSatuanForm(dataObj) {
  const errors = {};
  const data = dataObj || {};
  if (!isRequired(data.nama)) errors.nama = "Nama satuan wajib diisi";
  if (!isRequired(data.simbol)) errors.simbol = "Simbol satuan wajib diisi";
  return { isValid: Object.keys(errors).length === 0, errors };
}

function validateHargaForm(dataObj) {
  const errors = {};
  const data = dataObj || {};
  if (!isRequired(data.pasarId)) errors.pasarId = "Pasar wajib dipilih";
  if (!isRequired(data.komoditasId)) errors.komoditasId = "Komoditas wajib dipilih";
  if (!isRequired(data.satuan)) errors.satuan = "Satuan wajib dipilih";
  if (!isValidDate(data.tanggal)) errors.tanggal = "Tanggal tidak valid";
  if (!isPositiveNumber(data.harga)) errors.harga = "Harga harus berupa angka positif";
  return { isValid: Object.keys(errors).length === 0, errors };
}

if (typeof window !== "undefined") {
  window.isRequired = isRequired;
  window.isPositiveNumber = isPositiveNumber;
  window.isValidDate = isValidDate;
  window.validatePasarForm = validatePasarForm;
  window.validateKomoditasForm = validateKomoditasForm;
  window.validateSatuanForm = validateSatuanForm;
  window.validateHargaForm = validateHargaForm;
}