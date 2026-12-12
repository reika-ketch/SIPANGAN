(function () {
  let dashboardChartTren = null;
  let dashboardChartPasar = null;

  function renderDashboard() {
    const container = document.getElementById("dashboardContent");
    if (!container) return;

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

    renderStats();
    renderCharts();
    renderLatestPrices();
  }

  function renderStats() {
    const statistik = window.ambilStatistikDashboard
      ? window.ambilStatistikDashboard()
      : null;

    if (!statistik) return;

    const elTotalPasar = document.getElementById("statTotalPasar");
    const elTotalKomoditas = document.getElementById("statTotalKomoditas");
    const elTotalHarga = document.getElementById("statTotalHarga");
    const elWaktuUpdate = document.getElementById("statWaktuUpdate");

    if (elTotalPasar) {
      elTotalPasar.textContent = window.formatAngka
        ? window.formatAngka(statistik.totalPasar)
        : statistik.totalPasar;
    }

    if (elTotalKomoditas) {
      elTotalKomoditas.textContent = window.formatAngka
        ? window.formatAngka(statistik.totalKomoditas)
        : statistik.totalKomoditas;
    }

    if (elTotalHarga) {
      elTotalHarga.textContent = window.formatAngka
        ? window.formatAngka(statistik.totalPencatatan)
        : statistik.totalPencatatan;
    }

    if (elWaktuUpdate) {
      if (window.formatWaktuLengkap) {
        elWaktuUpdate.textContent = window.formatWaktuLengkap(new Date());
      } else if (statistik.updateTerakhir) {
        elWaktuUpdate.textContent = statistik.updateTerakhir;
      }
    }
  }

  function renderCharts() {
    if (!window.chartService) return;

    if (dashboardChartTren) {
      window.chartService.destroyChartInstance(dashboardChartTren);
      dashboardChartTren = null;
    }

    if (dashboardChartPasar) {
      window.chartService.destroyChartInstance(dashboardChartPasar);
      dashboardChartPasar = null;
    }

    const listKomoditas = window.ambilSemuaKomoditas
      ? window.ambilSemuaKomoditas()
      : [];

    const listHarga = window.ambilSemuaHargaWithRelasi
      ? window.ambilSemuaHargaWithRelasi()
      : [];

    if (listKomoditas.length === 0 || listHarga.length === 0) return;

    const komoditasSampel = listKomoditas[0];

    const hargaKomoditasSampel = listHarga
      .filter((h) => h.komoditasId === komoditasSampel.id)
      .sort((a, b) =>
        a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0
      );

    if (hargaKomoditasSampel.length > 0) {
      const labelsTren = hargaKomoditasSampel.map((h) =>
        window.formatTanggal ? window.formatTanggal(h.tanggal) : h.tanggal
      );

      const dataTren = hargaKomoditasSampel.map(
        (h) => Number(h.harga) || 0
      );

      dashboardChartTren = window.chartService.renderLineChart(
        "chartTren",
        labelsTren,
        dataTren,
        "Harga " + komoditasSampel.nama
      );
    }

    const tanggalTerakhir = listHarga.reduce((max, h) => {
      return h.tanggal && h.tanggal > max ? h.tanggal : max;
    }, "");

    const hargaTerbaru = listHarga.filter(
      (h) => h.tanggal === tanggalTerakhir
    );

    const komoditasPrioritas = hargaTerbaru.find((h) =>
      (h.namaKomoditas || "").toLowerCase().includes("beras")
    );

    const komoditasPerbandingan = komoditasPrioritas
      ? komoditasPrioritas.namaKomoditas
      : listKomoditas[0].nama;

    const dataPerbandingan = hargaTerbaru.filter(
      (h) => h.namaKomoditas === komoditasPerbandingan
    );

    if (dataPerbandingan.length > 0) {
      const labelsPasar = dataPerbandingan.map((h) => h.namaPasar || "-");
      const dataPasar = dataPerbandingan.map(
        (h) => Number(h.harga) || 0
      );

      dashboardChartPasar = window.chartService.renderBarChart(
        "chartPasar",
        labelsPasar,
        dataPasar,
        "Harga " + komoditasPerbandingan
      );
    }
  }

  function renderLatestPrices() {
    const tbody = document.getElementById("tabelHargaTerbaru");
    if (!tbody) return;

    const listHarga = window.ambilSemuaHargaWithRelasi
      ? window.ambilSemuaHargaWithRelasi()
      : [];

    if (listHarga.length === 0) {
      tbody.innerHTML = `
        <tr class="empty-row">
          <td colspan="5">Belum ada data harga.</td>
        </tr>
      `;
      return;
    }

    const terbaru = listHarga.slice(0, 5);

    tbody.innerHTML = terbaru
      .map((h) => {
        const tanggal = window.formatTanggal
          ? window.formatTanggal(h.tanggal)
          : h.tanggal || "-";

        const harga = window.formatRupiah
          ? window.formatRupiah(h.harga)
          : h.harga;

        return `
          <tr>
            <td>${tanggal}</td>
            <td>${h.namaPasar || "-"}</td>
            <td>${h.namaKomoditas || "-"}</td>
            <td class="col-currency">${harga}</td>
            <td>${h.satuan || "-"}</td>
          </tr>
        `;
      })
      .join("");
  }

  window.renderDashboard = renderDashboard;
})();
