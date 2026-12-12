function renderPengaturan() {
  const container = document.getElementById("pengaturanContent");
  if (!container) return;

  const appInfo = window.APP_INFO || {
    name: "SIPANGAN",
    fullName: "Sistem Informasi Pemantauan Harga Pangan",
    version: "-",
    author: "-"
  };

  container.innerHTML = `
    <div class="card p-lg">
      <h3 class="chart-title">Informasi Aplikasi</h3>
      <table class="data-table mt-md">
        <tbody>
          <tr>
            <td style="width: 200px; font-weight: 600;">Nama Aplikasi</td>
            <td>${appInfo.name}</td>
          </tr>
          <tr>
            <td style="font-weight: 600;">Nama Lengkap</td>
            <td>${appInfo.fullName}</td>
          </tr>
          <tr>
            <td style="font-weight: 600;">Versi</td>
            <td>${appInfo.version}</td>
          </tr>
          <tr>
            <td style="font-weight: 600;">Pembuat</td>
            <td>${appInfo.author}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card p-lg mt-md" style="border-left: 4px solid var(--color-danger);">
      <h3 class="chart-title text-danger">Zona Bahaya</h3>
      <p class="text-sm text-muted mt-sm mb-md" style="line-height: 1.6;">
        Tindakan di bawah ini akan menghapus seluruh data yang telah Anda input
        dan mengembalikannya ke data simulasi awal. Pastikan Anda sudah melakukan
        pencadangan data jika diperlukan.
      </p>
      <button type="button" id="btnResetData" class="btn btn-danger">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
          <path d="M3 3v5h5"></path>
        </svg>
        Reset Data ke Awal
      </button>
    </div>
  `;

  const btnReset = document.getElementById("btnResetData");
  if (btnReset) {
    btnReset.addEventListener("click", handleResetData);
  }
}

function handleResetData() {
  const konfirmasiPertama = window.confirm(
    "Apakah Anda yakin ingin menghapus SEMUA data dan mengembalikannya ke data simulasi?"
  );
  if (!konfirmasiPertama) return;

  const konfirmasiKedua = window.confirm(
    "PERINGATAN TERAKHIR: Tindakan ini tidak dapat dibatalkan. Lanjutkan?"
  );
  if (!konfirmasiKedua) return;

  if (typeof window.resetData === "function") {
    window.resetData();
  }

  if (typeof window.initStorage === "function") {
    window.initStorage();
  }

  window.alert("Data berhasil direset ke kondisi awal.");

  if (typeof window.renderPage === "function") {
    window.renderPage("dashboard");
  }
}

if (typeof window !== "undefined") {
  window.renderPengaturan = renderPengaturan;
}