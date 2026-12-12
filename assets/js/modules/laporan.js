function renderLaporan() {
  const container = document.getElementById("laporanContent");
  if (!container) return;

  container.innerHTML = `
    <div class="card p-lg no-print">
      <div class="form-row">
        <div class="form-group">
          <label for="laporanPasar" class="form-label">Pasar</label>
          <select id="laporanPasar" class="form-select">
            <option value="">Semua Pasar</option>
          </select>
        </div>
        <div class="form-group">
          <label for="laporanKomoditas" class="form-label">Komoditas</label>
          <select id="laporanKomoditas" class="form-select">
            <option value="">Semua Komoditas</option>
          </select>
        </div>
        <div class="form-group">
          <label for="laporanStartDate" class="form-label">Dari Tanggal</label>
          <input type="date" id="laporanStartDate" class="form-input">
        </div>
        <div class="form-group">
          <label for="laporanEndDate" class="form-label">Sampai Tanggal</label>
          <input type="date" id="laporanEndDate" class="form-input">
        </div>
      </div>

      <div class="flex justify-end gap-sm mt-md">
        <button type="button" id="btnExportCsv" class="btn btn-outline btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          CSV
        </button>
        <button type="button" id="btnExportExcel" class="btn btn-outline btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Excel
        </button>
        <button type="button" id="btnExportPdf" class="btn btn-secondary btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          PDF
        </button>
        <button type="button" id="btnPrint" class="btn btn-primary btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          Cetak
        </button>
      </div>
    </div>

    <div class="card p-lg mt-md" id="reportPaper">
      <div class="text-center mb-lg">
        <h2 style="margin-bottom: 4px;">SISTEM INFORMASI PEMANTAUAN HARGA PANGAN</h2>
        <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 4px;">Laporan Data Harga Pangan</h3>
        <p class="text-muted" id="laporanPeriode" style="font-size: 0.875rem;">Periode: -</p>
      </div>

      <div class="grid grid-cols-2 gap-md mb-lg no-print">
        <div class="stat-card">
          <div class="stat-value" id="laporanTotalData">0</div>
          <div class="stat-label">Total Transaksi</div>
        </div>
        <div class="stat-card">
          <div class="stat-value stat-value-mono" id="laporanRataRata">Rp 0</div>
          <div class="stat-label">Rata-rata Harga</div>
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th>Tanggal</th>
              <th>Pasar</th>
              <th>Komoditas</th>
              <th class="col-currency">Harga</th>
              <th>Satuan</th>
            </tr>
          </thead>
          <tbody id="laporanTableBody"></tbody>
        </table>
      </div>
    </div>
  `;

  populateLaporanDropdowns();
  updateLaporanPreview();

  const filterPasar = document.getElementById("laporanPasar");
  const filterKomoditas = document.getElementById("laporanKomoditas");
  const filterStartDate = document.getElementById("laporanStartDate");
  const filterEndDate = document.getElementById("laporanEndDate");

  if (filterPasar) filterPasar.addEventListener("change", updateLaporanPreview);
  if (filterKomoditas) filterKomoditas.addEventListener("change", updateLaporanPreview);
  if (filterStartDate) filterStartDate.addEventListener("change", updateLaporanPreview);
  if (filterEndDate) filterEndDate.addEventListener("change", updateLaporanPreview);

  const btnPrint = document.getElementById("btnPrint");
  if (btnPrint) btnPrint.addEventListener("click", handlePrint);

  const btnExportPdf = document.getElementById("btnExportPdf");
  if (btnExportPdf) btnExportPdf.addEventListener("click", handleExportPdf);

  const btnExportExcel = document.getElementById("btnExportExcel");
  if (btnExportExcel) btnExportExcel.addEventListener("click", handleExportExcel);

  const btnExportCsv = document.getElementById("btnExportCsv");
  if (btnExportCsv) btnExportCsv.addEventListener("click", handleExportCsv);
}

function populateLaporanDropdowns() {
  const fieldPasar = document.getElementById("laporanPasar");
  const fieldKomoditas = document.getElementById("laporanKomoditas");

  if (fieldPasar) {
    const daftarPasar = window.ambilSemuaPasar ? window.ambilSemuaPasar() : [];
    fieldPasar.innerHTML =
      `<option value="">Semua Pasar</option>` +
      daftarPasar.map((p) => `<option value="${p.id}">${p.nama}</option>`).join("");
  }

  if (fieldKomoditas) {
    const daftarKomoditas = window.ambilSemuaKomoditas ? window.ambilSemuaKomoditas() : [];
    fieldKomoditas.innerHTML =
      `<option value="">Semua Komoditas</option>` +
      daftarKomoditas.map((k) => `<option value="${k.id}">${k.nama}</option>`).join("");
  }
}

function updateLaporanPreview() {
  const tbody = document.getElementById("laporanTableBody");
  const elTotal = document.getElementById("laporanTotalData");
  const elRataRata = document.getElementById("laporanRataRata");
  const elPeriode = document.getElementById("laporanPeriode");

  const pasarId = document.getElementById("laporanPasar")?.value || "";
  const komoditasId = document.getElementById("laporanKomoditas")?.value || "";
  const startDate = document.getElementById("laporanStartDate")?.value || "";
  const endDate = document.getElementById("laporanEndDate")?.value || "";

  let data = window.filterHarga
    ? window.filterHarga({
        keyword: "",
        kecamatan: "Semua",
        kategori: "Semua",
        startDate: startDate,
        endDate: endDate
      })
    : [];

  data = window.deepClone ? window.deepClone(data) : data.slice();

  if (pasarId) {
    data = data.filter((item) => item.pasarId === pasarId);
  }
  if (komoditasId) {
    data = data.filter((item) => item.komoditasId === komoditasId);
  }

  window.filteredReportData = data;

  if (elTotal) {
    elTotal.textContent = window.formatAngka ? window.formatAngka(data.length) : data.length;
  }

  if (elRataRata) {
    if (data.length > 0) {
      const total = data.reduce((acc, item) => acc + (Number(item.harga) || 0), 0);
      const rataRata = Math.round(total / data.length);
      elRataRata.textContent = window.formatRupiah
        ? window.formatRupiah(rataRata)
        : rataRata;
    } else {
      elRataRata.textContent = window.formatRupiah ? window.formatRupiah(0) : "Rp 0";
    }
  }

  if (elPeriode) {
    const startText = startDate
      ? (window.formatTanggalPanjang ? window.formatTanggalPanjang(startDate) : startDate)
      : null;
    const endText = endDate
      ? (window.formatTanggalPanjang ? window.formatTanggalPanjang(endDate) : endDate)
      : null;

    let periodeText = "Semua Periode";
    if (startText && endText) {
      periodeText = `${startText} s.d ${endText}`;
    } else if (startText) {
      periodeText = `Sejak ${startText}`;
    } else if (endText) {
      periodeText = `Hingga ${endText}`;
    }

    elPeriode.textContent = `Periode: ${periodeText}`;
  }

  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">Tidak ada data pada periode/filter yang dipilih.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data
    .map((item, index) => {
      const tanggal = window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal || "-";
      const harga = window.formatRupiah ? window.formatRupiah(item.harga) : item.harga;
      return `
        <tr>
          <td class="col-center">${index + 1}</td>
          <td>${tanggal}</td>
          <td>${item.namaPasar || "-"}</td>
          <td>${item.namaKomoditas || "-"}</td>
          <td class="col-currency">${harga}</td>
          <td>${item.satuan || "-"}</td>
        </tr>
      `;
    })
    .join("");
}

function handlePrint() {
  window.print();
}

function handleExportPdf() {
  if (!window.filteredReportData || window.filteredReportData.length === 0) {
    window.alert("Tidak ada data untuk diekspor.");
    return;
  }

  const elPeriode = document.getElementById("laporanPeriode");
  const periodeText = elPeriode ? elPeriode.textContent.replace(/^Periode:\s*/, "") : "Semua Periode";

  const filterInfo = {
    judulLaporan: "Laporan Data Harga Pangan",
    periodeText: periodeText
  };

  window.pdfService.generateLaporanHargaPDF(window.filteredReportData, filterInfo);
}

function handleExportExcel() {
  if (!window.filteredReportData || window.filteredReportData.length === 0) {
    window.alert("Tidak ada data untuk diekspor.");
    return;
  }
  window.exportService.exportToExcel(window.filteredReportData, "Laporan_SIPANGAN.xlsx");
}

function handleExportCsv() {
  if (!window.filteredReportData || window.filteredReportData.length === 0) {
    window.alert("Tidak ada data untuk diekspor.");
    return;
  }
  window.exportService.exportToCSV(window.filteredReportData, "Laporan_SIPANGAN.csv");
}

if (typeof window !== "undefined") {
  window.renderLaporan = renderLaporan;
}