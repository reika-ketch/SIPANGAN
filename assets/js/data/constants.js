const APP_INFO = {
  name: "SIPANGAN",
  fullName: "Sistem Informasi Pemantauan Harga Pangan",
  version: "1.0.0 Prototype",
  author: "Admin"
};

const KATEGORI_KOMODITAS = [
  "Beras dan Bahan Pokok",
  "Sayuran",
  "Buah-buahan",
  "Daging dan Hasil Ternak",
  "Ikan dan Hasil Perikanan",
  "Minyak dan Bahan Pangan Lainnya"
];

const SATUAN_PENGUKURAN = [
  { id: "kg", label: "Kilogram (Kg)" },
  { id: "g", label: "Gram (g)" },
  { id: "l", label: "Liter (L)" },
  { id: "ml", label: "Mililiter (mL)" },
  { id: "butir", label: "Butir" },
  { id: "ikat", label: "Ikat" },
  { id: "buah", label: "Buah" },
  { id: "ekor", label: "Ekor" }
];

const STATUS_AKTIF = [
  { value: "aktif", label: "Aktif" },
  { value: "nonaktif", label: "Nonaktif" }
];

const KECAMATAN_LIST = [
  "Galang",
  "Batang Kuis",
  "Pagar Merbau",
  "Lubuk Pakam",
  "Pancur Batu",
  "Beringin",
  "Kutalimbaru"
];

const BULAN_INDONESIA = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember"
];

if (typeof window !== "undefined") {
  window.APP_INFO = APP_INFO;
  window.KATEGORI_KOMODITAS = KATEGORI_KOMODITAS;
  window.SATUAN_PENGUKURAN = SATUAN_PENGUKURAN;
  window.STATUS_AKTIF = STATUS_AKTIF;
  window.KECAMATAN_LIST = KECAMATAN_LIST;
  window.BULAN_INDONESIA = BULAN_INDONESIA;
}