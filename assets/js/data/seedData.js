const dataPasar = [
  {
    id: "PSR-001",
    nama: "Pasar Galang",
    alamat: "Jl. Besar Galang No. 12",
    kecamatan: "Galang",
    status: "Aktif"
  },
  {
    id: "PSR-002",
    nama: "Pasar Bakaran Batu",
    alamat: "Jl. Batang Kuis Raya No. 45",
    kecamatan: "Batang Kuis",
    status: "Aktif"
  },
  {
    id: "PSR-003",
    nama: "Pasar Mandala",
    alamat: "Jl. Pagar Merbau No. 8",
    kecamatan: "Pagar Merbau",
    status: "Aktif"
  },
  {
    id: "PSR-004",
    nama: "Pasar Lubuk Pakam",
    alamat: "Jl. Diponegoro No. 21",
    kecamatan: "Lubuk Pakam",
    status: "Aktif"
  }
];

const dataKomoditas = [
  {
    id: "KMD-001",
    nama: "Beras Premium",
    kategori: "Beras dan Bahan Pokok",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-002",
    nama: "Gula Pasir",
    kategori: "Beras dan Bahan Pokok",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-003",
    nama: "Minyak Goreng",
    kategori: "Minyak dan Bahan Pangan Lainnya",
    satuan: "Liter",
    status: "Aktif"
  },
  {
    id: "KMD-004",
    nama: "Cabai Merah",
    kategori: "Sayuran",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-005",
    nama: "Bawang Merah",
    kategori: "Sayuran",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-006",
    nama: "Telur Ayam",
    kategori: "Daging dan Hasil Ternak",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-007",
    nama: "Daging Sapi",
    kategori: "Daging dan Hasil Ternak",
    satuan: "Kg",
    status: "Aktif"
  },
  {
    id: "KMD-008",
    nama: "Ikan Nila",
    kategori: "Ikan dan Hasil Perikanan",
    satuan: "Kg",
    status: "Aktif"
  }
];

const dataSatuan = [
  { id: "SAT-001", nama: "Kilogram", simbol: "Kg" },
  { id: "SAT-002", nama: "Gram", simbol: "g" },
  { id: "SAT-003", nama: "Liter", simbol: "L" },
  { id: "SAT-004", nama: "Mililiter", simbol: "mL" },
  { id: "SAT-005", nama: "Butir", simbol: "Butir" },
  { id: "SAT-006", nama: "Ekor", simbol: "Ekor" }
];

const dataHarga = [
  {
    id: "HGA-001",
    pasarId: "PSR-001",
    komoditasId: "KMD-001",
    tanggal: "2026-12-11",
    harga: 15000,
    catatan: "Harga stabil"
  },
  {
    id: "HGA-002",
    pasarId: "PSR-001",
    komoditasId: "KMD-002",
    tanggal: "2026-12-11",
    harga: 18000,
    catatan: ""
  },
  {
    id: "HGA-003",
    pasarId: "PSR-002",
    komoditasId: "KMD-001",
    tanggal: "2026-12-11",
    harga: 15500,
    catatan: "Sedikit naik"
  },
  {
    id: "HGA-004",
    pasarId: "PSR-003",
    komoditasId: "KMD-004",
    tanggal: "2026-12-11",
    harga: 35000,
    catatan: "Pasokan terbatas"
  },
  {
    id: "HGA-005",
    pasarId: "PSR-002",
    komoditasId: "KMD-005",
    tanggal: "2026-12-11",
    harga: 32000,
    catatan: ""
  },
  {
    id: "HGA-006",
    pasarId: "PSR-001",
    komoditasId: "KMD-001",
    tanggal: "2026-12-10",
    harga: 14800,
    catatan: ""
  },
  {
    id: "HGA-007",
    pasarId: "PSR-001",
    komoditasId: "KMD-002",
    tanggal: "2026-12-10",
    harga: 17500,
    catatan: ""
  },
  {
    id: "HGA-008",
    pasarId: "PSR-002",
    komoditasId: "KMD-001",
    tanggal: "2026-12-10",
    harga: 15000,
    catatan: "Harga normal"
  },
  {
    id: "HGA-009",
    pasarId: "PSR-003",
    komoditasId: "KMD-004",
    tanggal: "2026-12-10",
    harga: 33000,
    catatan: ""
  },
  {
    id: "HGA-010",
    pasarId: "PSR-002",
    komoditasId: "KMD-005",
    tanggal: "2026-12-10",
    harga: 30000,
    catatan: "Panen lokal"
  },
  {
    id: "HGA-011",
    pasarId: "PSR-004",
    komoditasId: "KMD-003",
    tanggal: "2026-12-11",
    harga: 21000,
    catatan: ""
  },
  {
    id: "HGA-012",
    pasarId: "PSR-004",
    komoditasId: "KMD-006",
    tanggal: "2026-12-11",
    harga: 28000,
    catatan: "Harga naik menjelang akhir tahun"
  }
];

if (typeof window !== "undefined") {
  window.dataPasar = dataPasar;
  window.dataKomoditas = dataKomoditas;
  window.dataSatuan = dataSatuan;
  window.dataHarga = dataHarga;
}