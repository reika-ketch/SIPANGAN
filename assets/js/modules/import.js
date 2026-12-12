function renderImport() {
  const container = document.getElementById("importContent");
  if (!container) return;

  container.innerHTML = `
    <div class="card p-lg">
      <h3 class="chart-title">Unggah File Data Harga</h3>
      <p class="text-muted mb-md" style="font-size: 0.875rem;">
        Unggah file Excel (.xlsx, .xls) atau CSV yang berisi data harga pangan.
        Pastikan kolom sesuai dengan format yang ditentukan di bawah.
      </p>

      <div class="form-group">
        <label for="inputFileImport" class="form-label">Pilih File</label>
        <input type="file" id="inputFileImport" class="form-file" accept=".xlsx, .xls, .csv">
      </div>

      <div class="mt-md p-md" style="background-color: var(--color-surface-alt); border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
        <p class="font-semibold mb-sm" style="font-size: 0.8125rem;">Format Kolom yang Diperlukan:</p>
        <ul class="text-sm text-muted" style="line-height: 1.8; padding-left: 1rem; list-style: disc;">
          <li><strong>Pasar</strong> - Nama pasar (harus sesuai master data)</li>
          <li><strong>Komoditas</strong> - Nama komoditas (harus sesuai master data)</li>
          <li><strong>Tanggal</strong> - Format YYYY-MM-DD atau DD/MM/YYYY</li>
          <li><strong>Harga</strong> - Nominal harga (angka positif)</li>
          <li><strong>Satuan</strong> - Simbol satuan (misal: Kg, Liter)</li>
          <li><strong>Catatan</strong> - Opsional</li>
        </ul>
      </div>

      <div class="mt-md">
        <button type="button" id="btnDownloadTemplate" class="btn btn-outline btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Unduh Template
        </button>
      </div>
    </div>

    <div class="card p-lg mt-md hidden" id="panelPreview">
      <div class="flex items-center justify-between mb-md">
        <h3 class="chart-title" style="margin-bottom: 0;">Pratinjau Data</h3>
        <div id="importSummary" class="text-sm"></div>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th>Pasar</th>
              <th>Komoditas</th>
              <th>Tanggal</th>
              <th class="col-currency">Harga</th>
              <th>Satuan</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="importPreviewBody"></tbody>
        </table>
      </div>
    </div>

    <div class="flex justify-end gap-sm mt-md hidden" id="actionImport">
      <button type="button" id="btnCancelImport" class="btn btn-outline">Batalkan</button>
      <button type="button" id="btnExecuteImport" class="btn btn-primary">Konfirmasi Import</button>
    </div>
  `;

  const inputFile = document.getElementById("inputFileImport");
  if (inputFile) {
    inputFile.addEventListener("change", handleFileUpload);
  }

  const btnExecute = document.getElementById("btnExecuteImport");
  if (btnExecute) {
    btnExecute.addEventListener("click", handleExecuteImport);
  }

  const btnCancel = document.getElementById("btnCancelImport");
  if (btnCancel) {
    btnCancel.addEventListener("click", resetImportState);
  }

  const btnTemplate = document.getElementById("btnDownloadTemplate");
  if (btnTemplate) {
    btnTemplate.addEventListener("click", () => {
      if (window.exportService && typeof window.exportService.exportToCSV === "function") {
        window.exportService.exportToCSV(
          [
            {
              namaPasar: "Pasar Galang",
              namaKomoditas: "Beras Premium",
              kategori: "Beras dan Bahan Pokok",
              tanggal: "2026-12-11",
              harga: 15000,
              satuan: "Kg",
              catatan: "Contoh"
            }
          ],
          "Template_Import_SIPANGAN.csv"
        );
      } else {
        window.alert("Fitur unduh template belum tersedia.");
      }
    });
  }

  window.tempImportData = [];
}

async function handleFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const btnExecute = document.getElementById("btnExecuteImport");
  if (btnExecute) {
    btnExecute.disabled = true;
    btnExecute.textContent = "Memproses file...";
  }

  try {
    const rawData = await window.importService.readSpreadsheetFile(file);
    const validation = window.importService.processImportData(rawData);
    window.tempImportData = validation.validRows || [];
    renderPreview(validation);
  } catch (err) {
    console.error("Gagal memproses file:", err);
    window.alert("Gagal memproses file: " + (err.message || "Format file tidak dikenali"));
    resetImportState();
  } finally {
    if (btnExecute) {
      btnExecute.disabled = false;
      btnExecute.textContent = "Konfirmasi Import";
    }
  }
}

function renderPreview(validation) {
  const panelPreview = document.getElementById("panelPreview");
  const actionImport = document.getElementById("actionImport");
  const tbody = document.getElementById("importPreviewBody");
  const summary = document.getElementById("importSummary");
  const btnExecute = document.getElementById("btnExecuteImport");

  if (panelPreview) panelPreview.classList.remove("hidden");
  if (actionImport) actionImport.classList.remove("hidden");
  if (!tbody) return;

  const validRows = validation.validRows || [];
  const invalidRows = validation.invalidRows || [];

  if (summary) {
    summary.innerHTML = `
      <span class="badge badge-success">Valid: ${validRows.length}</span>
      <span class="badge badge-danger" style="margin-left: 6px;">Gagal: ${invalidRows.length}</span>
    `;
  }

  let no = 1;
  const rowsHtml = [];

  invalidRows.forEach((item) => {
    const data = item.data || {};
    const namaPasar = data["Pasar"] || data["Nama Pasar"] || "-";
    const namaKomoditas = data["Komoditas"] || "-";
    const tanggal = data["Tanggal"] || "-";
    const harga = data["Harga"] || "-";
    const satuan = data["Satuan"] || "-";

    rowsHtml.push(`
      <tr>
        <td class="col-center">${no++}</td>
        <td>${namaPasar}</td>
        <td>${namaKomoditas}</td>
        <td>${tanggal}</td>
        <td class="col-currency">${harga}</td>
        <td>${satuan}</td>
        <td><span class="badge badge-danger" title="${item.alasan || ""}">Gagal</span></td>
      </tr>
    `);
  });

  validRows.forEach((item) => {
    const komoditasNama = window.ambilKomoditasById
      ? (window.ambilKomoditasById(item.komoditasId)?.nama || "-")
      : "-";
    const pasarNama = window.ambilPasarById
      ? (window.ambilPasarById(item.pasarId)?.nama || "-")
      : "-";
    const tanggal = window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal;
    const harga = window.formatRupiah ? window.formatRupiah(item.harga) : item.harga;

    rowsHtml.push(`
      <tr>
        <td class="col-center">${no++}</td>
        <td>${pasarNama}</td>
        <td>${komoditasNama}</td>
        <td>${tanggal}</td>
        <td class="col-currency">${harga}</td>
        <td>${item.satuan || "-"}</td>
        <td><span class="badge badge-success">Valid</span></td>
      </tr>
    `);
  });

  if (rowsHtml.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="7">Tidak ada data yang dapat diproses.</td>
      </tr>
    `;
  } else {
    tbody.innerHTML = rowsHtml.join("");
  }

  if (btnExecute) {
    if (validRows.length === 0) {
      btnExecute.disabled = true;
      btnExecute.textContent = "Tidak Ada Data Valid";
    } else {
      btnExecute.disabled = false;
      btnExecute.textContent = `Konfirmasi Import (${validRows.length})`;
    }
  }
}

function handleExecuteImport() {
  if (!window.tempImportData || window.tempImportData.length === 0) {
    window.alert("Tidak ada data valid untuk diimport.");
    return;
  }

  const jumlah = window.tempImportData.length;
  if (!window.confirm(`Import ${jumlah} data ke dalam sistem?`)) return;

  const berhasil = window.importService.executeImport(window.tempImportData);
  window.alert(`Berhasil mengimport ${berhasil} data!`);

  if (typeof window.renderHargaTable === "function") {
    window.renderHargaTable();
  }

  resetImportState();
}

function resetImportState() {
  const inputFile = document.getElementById("inputFileImport");
  const panelPreview = document.getElementById("panelPreview");
  const actionImport = document.getElementById("actionImport");
  const tbody = document.getElementById("importPreviewBody");
  const btnExecute = document.getElementById("btnExecuteImport");

  if (inputFile) inputFile.value = "";
  if (panelPreview) panelPreview.classList.add("hidden");
  if (actionImport) actionImport.classList.add("hidden");
  if (tbody) tbody.innerHTML = "";
  if (btnExecute) {
    btnExecute.disabled = false;
    btnExecute.textContent = "Konfirmasi Import";
  }

  window.tempImportData = [];
}

if (typeof window !== "undefined") {
  window.renderImport = renderImport;
}