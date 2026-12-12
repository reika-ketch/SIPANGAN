function renderRiwayat() {
  const container = document.getElementById("riwayatContent");
  if (!container) return;

  container.innerHTML = `
    <div class="card p-lg">
      <div class="form-row">
        <div class="form-group">
          <label for="riwayatKomoditas" class="form-label">Komoditas</label>
          <select id="riwayatKomoditas" class="form-select">
            <option value="">-- Pilih Komoditas --</option>
          </select>
        </div>
        <div class="form-group">
          <label for="riwayatPasar" class="form-label">Pasar</label>
          <select id="riwayatPasar" class="form-select">
            <option value="">Semua Pasar</option>
          </select>
        </div>
        <div class="form-group">
          <label for="riwayatStartDate" class="form-label">Dari Tanggal</label>
          <input type="date" id="riwayatStartDate" class="form-input">
        </div>
        <div class="form-group">
          <label for="riwayatEndDate" class="form-label">Sampai Tanggal</label>
          <input type="date" id="riwayatEndDate" class="form-input">
        </div>
      </div>
    </div>

    <div class="chart-container mt-md">
      <h3 class="chart-title">Tren Perkembangan Harga</h3>
      <div class="chart-wrapper">
        <canvas id="chartRiwayat"></canvas>
      </div>
    </div>

    <div class="table-responsive mt-md">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Nama Pasar</th>
            <th class="col-currency">Harga</th>
            <th class="col-center">Perubahan</th>
            <th>Satuan</th>
          </tr>
        </thead>
        <tbody id="riwayatTableBody"></tbody>
      </table>
    </div>
  `;

  populateRiwayatDropdowns();

  const filterKomoditas = document.getElementById("riwayatKomoditas");
  const filterPasar = document.getElementById("riwayatPasar");
  const filterStartDate = document.getElementById("riwayatStartDate");
  const filterEndDate = document.getElementById("riwayatEndDate");

  if (filterKomoditas) filterKomoditas.addEventListener("change", updateRiwayatData);
  if (filterPasar) filterPasar.addEventListener("change", updateRiwayatData);
  if (filterStartDate) filterStartDate.addEventListener("change", updateRiwayatData);
  if (filterEndDate) filterEndDate.addEventListener("change", updateRiwayatData);
}

function populateRiwayatDropdowns() {
  const fieldKomoditas = document.getElementById("riwayatKomoditas");
  const fieldPasar = document.getElementById("riwayatPasar");

  if (fieldKomoditas) {
    const daftarKomoditas = window.ambilSemuaKomoditas ? window.ambilSemuaKomoditas() : [];
    fieldKomoditas.innerHTML =
      `<option value="">-- Pilih Komoditas --</option>` +
      daftarKomoditas
        .map((k) => `<option value="${k.id}">${k.nama}</option>`)
        .join("");
  }

  if (fieldPasar) {
    const daftarPasar = window.ambilSemuaPasar ? window.ambilSemuaPasar() : [];
    fieldPasar.innerHTML =
      `<option value="">Semua Pasar</option>` +
      daftarPasar
        .map((p) => `<option value="${p.id}">${p.nama}</option>`)
        .join("");
  }

  updateRiwayatData();
}

function updateRiwayatData() {
  const komoditasId = document.getElementById("riwayatKomoditas")?.value || "";
  const pasarId = document.getElementById("riwayatPasar")?.value || "";
  const startDate = document.getElementById("riwayatStartDate")?.value || "";
  const endDate = document.getElementById("riwayatEndDate")?.value || "";

  if (!komoditasId) {
    const tbody = document.getElementById("riwayatTableBody");
    if (tbody) {
      tbody.innerHTML = `
        <tr class="empty-row">
          <td colspan="5">Pilih komoditas untuk melihat riwayat.</td>
        </tr>
      `;
    }
    if (window.riwayatChartInstance && window.chartService) {
      window.chartService.destroyChartInstance(window.riwayatChartInstance);
      window.riwayatChartInstance = null;
    }
    return;
  }

  let data = window.ambilRiwayatHarga ? window.ambilRiwayatHarga(komoditasId, pasarId) : [];

  if (startDate) {
    data = data.filter((item) => item.tanggal >= startDate);
  }
  if (endDate) {
    data = data.filter((item) => item.tanggal <= endDate);
  }

  renderRiwayatChart(data);
  renderRiwayatTable(data);
}

function renderRiwayatChart(data) {
  if (!window.chartService) return;

  if (window.riwayatChartInstance) {
    window.chartService.destroyChartInstance(window.riwayatChartInstance);
    window.riwayatChartInstance = null;
  }

  if (!data || data.length === 0) return;

  const labels = data.map((item) =>
    window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal
  );
  const dataValues = data.map((item) => Number(item.harga) || 0);

  const komoditasNama =
    (data[0] && data[0].namaKomoditas) ? data[0].namaKomoditas : "Komoditas";

  window.riwayatChartInstance = window.chartService.renderLineChart(
    "chartRiwayat",
    labels,
    dataValues,
    "Tren Harga " + komoditasNama
  );
}

function renderRiwayatTable(data) {
  const tbody = document.getElementById("riwayatTableBody");
  if (!tbody) return;

  if (!data || data.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="5">Tidak ada data riwayat.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data
    .map((item, index) => {
      const harga = Number(item.harga) || 0;
      const hargaSebelumnya = index > 0 ? Number(data[index - 1].harga) || 0 : null;

      let indikator = `<span class="text-muted">- Tetap</span>`;
      if (index === 0) {
        indikator = `<span class="text-muted">-</span>`;
      } else if (harga > hargaSebelumnya) {
        indikator = `<span class="text-success">↑ Naik</span>`;
      } else if (harga < hargaSebelumnya) {
        indikator = `<span class="text-danger">↓ Turun</span>`;
      }

      const tanggal = window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal || "-";
      const hargaFormatted = window.formatRupiah ? window.formatRupiah(harga) : harga;

      return `
        <tr>
          <td>${tanggal}</td>
          <td>${item.namaPasar || "-"}</td>
          <td class="col-currency">${hargaFormatted}</td>
          <td class="col-center">${indikator}</td>
          <td>${item.satuan || "-"}</td>
        </tr>
      `;
    })
    .join("");
}

if (typeof window !== "undefined") {
  window.renderRiwayat = renderRiwayat;
}