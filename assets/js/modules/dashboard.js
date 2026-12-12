function renderCharts() {
  if (!window.chartService) return;

  if (dashboardChartTren) { window.chartService.destroyChartInstance(dashboardChartTren); dashboardChartTren = null; }
  if (dashboardChartPasar) { window.chartService.destroyChartInstance(dashboardChartPasar); dashboardChartPasar = null; }

  const listHarga = window.ambilSemuaHargaWithRelasi ? window.ambilSemuaHargaWithRelasi() : [];
  if (listHarga.length === 0) return;

  // --- 1. GRAFIK TREN (Ambil komoditas pertama) ---
  const komoditasSampelId = listHarga[0].komoditasId;
  const namaKomoditasSampel = listHarga[0].namaKomoditas;
  
  let hargaSampel = listHarga.filter((h) => h.komoditasId === komoditasSampelId);
  hargaSampel.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

  if (hargaSampel.length > 0) {
    const labelsTren = hargaSampel.map((h) => window.formatTanggal(h.tanggal));
    const dataTren = hargaSampel.map((h) => Number(h.harga) || 0);
    dashboardChartTren = window.chartService.renderLineChart("chartTren", labelsTren, dataTren, "Harga " + namaKomoditasSampel);
  }

  // --- 2. GRAFIK PERBANDINGAN PASAR ---
  // Cari komoditas yang datanya paling banyak
  const hitungKomoditas = {};
  listHarga.forEach(h => {
    if (!hitungKomoditas[h.komoditasId]) hitungKomoditas[h.komoditasId] = { count: 0, nama: h.namaKomoditas };
    hitungKomoditas[h.komoditasId].count++;
  });

  let idKomoditasTerbanyak = null;
  let namaKomoditasTerbanyak = "";
  let maxCount = 0;

  for (const id in hitungKomoditas) {
    if (hitungKomoditas[id].count > maxCount) {
      maxCount = hitungKomoditas[id].count;
      idKomoditasTerbanyak = id;
      namaKomoditasTerbanyak = hitungKomoditas[id].nama;
    }
  }

  // Ambil semua data untuk komoditas tersebut
  const dataKomoditas = listHarga.filter(h => h.komoditasId === idKomoditasTerbanyak);
  
  // KELOMPOKKAN BERDASARKAN PASAR (Ambil harga paling baru per pasar)
  const dataPerPasar = {};
  dataKomoditas.forEach(h => {
    // Karena listHarga udah di-sort dari tanggal terbaru, 
    // data pertama yang masuk ke objek ini adalah data paling baru untuk pasar tersebut
    if (!dataPerPasar[h.namaPasar]) {
      dataPerPasar[h.namaPasar] = Number(h.harga) || 0;
    }
  });

  const labelsPasar = Object.keys(dataPerPasar);
  const valuesPasar = Object.values(dataPerPasar);

  if (labelsPasar.length > 0) {
    dashboardChartPasar = window.chartService.renderBarChart(
      "chartPasar", 
      labelsPasar, 
      valuesPasar, 
      "Harga Terbaru " + namaKomoditasTerbanyak
    );
  }
}
