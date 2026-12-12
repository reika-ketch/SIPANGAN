function formatRupiah(angka) {
  if (angka === null || angka === undefined || angka === "" || isNaN(Number(angka))) {
    return "Rp 0";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(Number(angka));
}

function formatAngka(angka) {
  if (angka === null || angka === undefined || angka === "" || isNaN(Number(angka))) {
    return "0";
  }
  return new Intl.NumberFormat("id-ID").format(Number(angka));
}

function formatTanggal(tanggalString) {
  if (!tanggalString || typeof tanggalString !== "string") {
    return "-";
  }
  const parts = tanggalString.split("-");
  if (parts.length !== 3) {
    return "-";
  }
  const [tahun, bulan, hari] = parts;
  return `${hari}-${bulan}-${tahun}`;
}

function formatTanggalPanjang(tanggalString) {
  if (!tanggalString || typeof tanggalString !== "string") {
    return "-";
  }
  const parts = tanggalString.split("-");
  if (parts.length !== 3) {
    return "-";
  }
  const [tahun, bulan, hari] = parts;
  const bulanIndex = parseInt(bulan, 10) - 1;
  const namaBulan = window.BULAN_INDONESIA ? window.BULAN_INDONESIA[bulanIndex] : bulan;
  if (!namaBulan) {
    return "-";
  }
  return `${parseInt(hari, 10)} ${namaBulan} ${tahun}`;
}

function formatWaktuLengkap(dateObj) {
  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return "-";
  }
  const hari = String(dateObj.getDate()).padStart(2, "0");
  const bulan = String(dateObj.getMonth() + 1).padStart(2, "0");
  const tahun = dateObj.getFullYear();
  const jam = String(dateObj.getHours()).padStart(2, "0");
  const menit = String(dateObj.getMinutes()).padStart(2, "0");
  return `${hari}-${bulan}-${tahun} ${jam}:${menit}`;
}

function formatPersen(angka) {
  if (angka === null || angka === undefined || angka === "" || isNaN(Number(angka))) {
    return "0%";
  }
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2
  }).format(Number(angka));
  return `${formatted}%`;
}

if (typeof window !== "undefined") {
  window.formatRupiah = formatRupiah;
  window.formatAngka = formatAngka;
  window.formatTanggal = formatTanggal;
  window.formatTanggalPanjang = formatTanggalPanjang;
  window.formatWaktuLengkap = formatWaktuLengkap;
  window.formatPersen = formatPersen;
}