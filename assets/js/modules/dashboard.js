function renderDashboard() {
  const container = document.getElementById("dashboardContent");
  if (!container) return;

  // 1. Tampilkan HTML Dasar (Kartu & Grafik)
  container.innerHTML = `
    <div class="grid grid-cols-4 gap-md">
      <div class="stat-card">
        <div class="stat-value" id="statTotalPasar">0</div>
        <div class="stat-label">Total Pasar</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" id="statTotalKomoditas">0</div>
        <div class="stat-label">Total Komoditas</div>
      </div>
      <div class="stat-card">
        <div class="stat-value" id="statTotalHarga">0</div>
        <div class="stat-label">Total Pencatatan Harga</div>
      </div>
      <div class="stat-card">
        <div class="stat-value stat-value-mono" id="statWaktuUpdate" style="font-size: 1rem;">-</div>
        <div class="stat-label">Pembaruan Terakhir</div>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-md mt-md">
      <div class="chart-container">
        <h3 class="chart-title">Tren Harga Komoditas</h3>
        <div class="chart-wrapper">
          <canvas id="chartTren"></canvas>
        </div>
      </div>
      <div class="chart-container">
        <h3 class="chart-title">Perbandingan Harga Antar Pasar</h3>
        <div class="chart-wrapper">
          <canvas id="chartPasar"></canvas>
        </div>
      </div>
    </div>

    <div class="card mt-md">
      <div class="p-lg">
        <h3 class="chart-title">Harga Terbaru</h3>
        <div class="table-responsive mt-md">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Nama Pasar</th>
                <th>Nama Komoditas</th>
                <th class="col-currency">Harga</th>
                <th>Satuan</th>
              </tr>
            </thead>
            <tbody id="tabelHargaTerbaru"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // 2. Isi Angka Statistik (dibungkus try-catch biar ga crash)
  try {
    const statistik = window.ambilStatistikDashboard();
    if (statistik) {
      document.getElementById("statTotalPasar").textContent = statistik.totalPasar;
      document.getElementById("statTotalKomoditas").textContent = statistik.totalKomoditas;
      document.getElementById("statTotalHarga").textContent = statistik.totalPencatatan;
      document.getElementById("statWaktuUpdate").textContent = new Date().toLocaleDateString('id-ID');
    }
  } catch (e) { console.log("Error stats:", e); }

  // 3. Isi Tabel Harga Terbaru
  try {
    const listHarga = window.ambilSemuaHargaWithRelasi() || [];
    const tbody = document.getElementById("tabelHargaTerbaru");
    if (tbody && listHarga.length > 0) {
      tbody.innerHTML = listHarga.slice(0, 5).map(h => `
        <tr>
          <td>${window.formatTanggal(h.tanggal)}</td>
          <td>${h.namaPasar}</td>
          <td>${h.namaKomoditas}</td>
          <td class="col-currency text-right font-mono">${window.formatRupiah(h.harga)}</td>
          <td>${h.satuan}</td>
        </tr>
      `).join("");
    }
  } catch (e) { console.log("Error tabel:", e); }

  // 4. Render Grafik (Dibungkus try-catch)
  try {
    if (window.chartService) {
      const listHarga = window.ambilSemuaHargaWithRelasi() || [];
      const listKomoditas = window.ambilSemuaKomoditas() || [];
      
      if (listHarga.length > 0 && listKomoditas.length > 0) {
        const komoditasSampel = listKomoditas[0];
        let hargaSampel = listHarga.filter(h => h.komoditasId === komoditasSampel.id);
        hargaSampel.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

        if (hargaSampel.length > 0) {
          window.chartService.renderLineChart(
            "chartTren", 
            hargaSampel.map(h => window.formatTanggal(h.tanggal)), 
            hargaSampel.map(h => Number(h.harga)), 
            "Harga " + komoditasSampel.nama
          );
        }
      }
    }
  } catch (e) { console.log("Error grafik:", e); }
}

if (typeof window !== "undefined") {
  window.renderDashboard = renderDashboard;
}
