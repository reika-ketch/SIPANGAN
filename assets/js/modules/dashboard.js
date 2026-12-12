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

  // --- 2. GRAFIK PERBANDINGAN PASAR (Anti-Gagal) ---
  // Kita cari komoditas mana yang punya data terbanyak di database
  const hitungKomoditas = {};
  listHarga.forEach(h => {
    if (!hitungKomoditas[h.komoditasId]) {
      hitungKomoditas[h.komoditasId] = { count: 0, nama: h.namaKomoditas };
    }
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

  // Ambil semua data dari komoditas terbanyak tersebut
  const dataKomoditasTerbanyak = listHarga.filter(h => h.komoditasId === idKomoditasTerbanyak);
  
  // Urutkan dari tanggal terbaru
  dataKomoditasTerbanyak.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

  if (dataKomoditasTerbanyak.length > 0) {
    // Ambil tanggal terbaru dari komoditas ini
    const tanggalTerbaru = dataKomoditasTerbanyak[0].tanggal;
    
    // Filter hanya data di tanggal terbaru
    const dataHariIni = dataKomoditasTerbanyak.filter(h => h.tanggal === tanggalTerbaru);

    const labelsPasar = dataHariIni.map((h) => h.namaPasar || "-");
    const valuesPasar = dataHariIni.map((h) => Number(h.harga) || 0);

    dashboardChartPasar = window.chartService.renderBarChart(
      "chartPasar", 
      labelsPasar, 
      valuesPasar, 
      "Harga " + namaKomoditasTerbanyak + " (" + window.formatTanggal(tanggalTerbaru) + ")"
    );
    
    // Debugging di console (biar kamu bisa liat prosesnya)
    console.log("Grafik Pasar di-render dengan data:", dataHariIni);
  }
}
