function renderPasar() {
  const container = document.getElementById("pasarContent");
  if (!container) return;

  const opsiKecamatan = (window.KECAMATAN_LIST || [])
    .map((kec) => `<option value="${kec}">${kec}</option>`)
    .join("");

  container.innerHTML = `
    <div class="page-header">
      <div class="toolbar">
        <div class="search-bar">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" id="searchPasar" class="form-input" placeholder="Cari nama atau alamat pasar...">
        </div>
        <select id="filterPasarKecamatan" class="form-select">
          <option value="Semua">Semua Kecamatan</option>
          ${opsiKecamatan}
        </select>
        <select id="filterPasarStatus" class="form-select">
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>
      </div>
      <button type="button" id="btnAddPasar" class="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Tambah Pasar
      </button>
    </div>

    <div class="table-responsive mt-md">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th>Nama Pasar</th>
            <th>Alamat</th>
            <th>Kecamatan</th>
            <th>Status</th>
            <th class="col-action" style="width: 100px;">Aksi</th>
          </tr>
        </thead>
        <tbody id="pasarTableBody"></tbody>
      </table>
    </div>
  `;

  renderPasarTable();

  const btnAddPasar = document.getElementById("btnAddPasar");
  if (btnAddPasar) {
    btnAddPasar.addEventListener("click", () => openModalPasar("add"));
  }

  const searchInput = document.getElementById("searchPasar");
  const filterKecamatan = document.getElementById("filterPasarKecamatan");
  const filterStatus = document.getElementById("filterPasarStatus");

  if (searchInput) {
    const debouncedSearch = window.debounce(() => renderPasarTable(), 300);
    searchInput.addEventListener("input", debouncedSearch);
  }

  if (filterKecamatan) {
    filterKecamatan.addEventListener("change", renderPasarTable);
  }

  if (filterStatus) {
    filterStatus.addEventListener("change", renderPasarTable);
  }

  const tableBody = document.getElementById("pasarTableBody");
  if (tableBody) {
    tableBody.addEventListener("click", handlePasarTableClick);
  }

  const formPasar = document.getElementById("formPasar");
  if (formPasar && !formPasar.dataset.listenerAttached) {
    formPasar.addEventListener("submit", handlePasarFormSubmit);
    formPasar.dataset.listenerAttached = "true";
  }

  const modalPasar = document.getElementById("modalPasar");
  if (modalPasar && !modalPasar.dataset.listenerAttached) {
    modalPasar.querySelectorAll("[data-close-modal='modalPasar']").forEach((btn) => {
      btn.addEventListener("click", closeModalPasar);
    });
    modalPasar.addEventListener("click", (e) => {
      if (e.target === modalPasar) closeModalPasar();
    });
    modalPasar.dataset.listenerAttached = "true";
  }
}

function renderPasarTable() {
  const tbody = document.getElementById("pasarTableBody");
  if (!tbody) return;

  const keyword = document.getElementById("searchPasar")?.value || "";
  const kecamatan = document.getElementById("filterPasarKecamatan")?.value || "Semua";
  const status = document.getElementById("filterPasarStatus")?.value || "Semua";

  const data = window.filterDanCariPasar(keyword, kecamatan, status);

  if (!data || data.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">Data tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data
    .map((item, index) => {
      const badgeClass = item.status === "Aktif" ? "badge-success" : "badge-danger";
      return `
        <tr>
          <td class="col-center">${index + 1}</td>
          <td>${item.nama || "-"}</td>
          <td>${item.alamat || "-"}</td>
          <td>${item.kecamatan || "-"}</td>
          <td><span class="badge ${badgeClass}">${item.status || "-"}</span></td>
          <td class="col-action">
            <button type="button" class="btn-icon btn-edit" data-id="${item.id}" aria-label="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
            <button type="button" class="btn-icon btn-icon-danger btn-delete" data-id="${item.id}" aria-label="Hapus">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
              </svg>
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function handlePasarTableClick(event) {
  const editBtn = event.target.closest(".btn-edit");
  const deleteBtn = event.target.closest(".btn-delete");

  if (editBtn) {
    const id = editBtn.dataset.id;
    openModalPasar("edit", id);
    return;
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    if (!window.confirm("Hapus data pasar ini?")) return;

    const hasil = window.hapusPasarData(id);
    if (!hasil.success) {
      window.alert(hasil.message);
      return;
    }

    window.alert(hasil.message);
    renderPasarTable();
  }
}

function openModalPasar(mode, id = null) {
  const modal = document.getElementById("modalPasar");
  const modalTitle = document.getElementById("modalPasarTitle");
  const form = document.getElementById("formPasar");
  if (!modal || !form) return;

  const fieldNama = document.getElementById("pasarNama");
  const fieldAlamat = document.getElementById("pasarAlamat");
  const fieldKecamatan = document.getElementById("pasarKecamatan");
  const fieldStatus = document.getElementById("pasarStatus");

  const daftarKecamatan = window.KECAMATAN_LIST || [];
  if (fieldKecamatan) {
    fieldKecamatan.innerHTML =
      `<option value="">-- Pilih Kecamatan --</option>` +
      daftarKecamatan.map((kec) => `<option value="${kec}">${kec}</option>`).join("");
  }

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  if (mode === "edit" && id) {
    const data = window.ambilPasarById(id);
    if (!data) {
      window.alert("Data pasar tidak ditemukan.");
      return;
    }
    if (modalTitle) modalTitle.textContent = "Edit Pasar";
    if (fieldNama) fieldNama.value = data.nama || "";
    if (fieldAlamat) fieldAlamat.value = data.alamat || "";
    if (fieldKecamatan) fieldKecamatan.value = data.kecamatan || "";
    if (fieldStatus) fieldStatus.value = data.status || "Aktif";
    form.dataset.id = id;
  } else {
    if (modalTitle) modalTitle.textContent = "Tambah Pasar";
    form.reset();
    delete form.dataset.id;
    if (fieldStatus) fieldStatus.value = "Aktif";
  }

  modal.classList.remove("hidden");
  if (fieldNama) fieldNama.focus();
}

function closeModalPasar() {
  const modal = document.getElementById("modalPasar");
  const form = document.getElementById("formPasar");
  if (modal) modal.classList.add("hidden");
  if (form) {
    form.reset();
    delete form.dataset.id;
    form.querySelectorAll(".form-error-message").forEach((el) => {
      el.textContent = "";
      el.classList.add("hidden");
    });
    form.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
    });
  }
}

function handlePasarFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const dataObj = {
    nama: document.getElementById("pasarNama")?.value.trim() || "",
    alamat: document.getElementById("pasarAlamat")?.value.trim() || "",
    kecamatan: document.getElementById("pasarKecamatan")?.value || "",
    status: document.getElementById("pasarStatus")?.value || ""
  };

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  const id = form.dataset.id;
  let hasil;
  if (id) {
    hasil = window.perbaruiPasar(id, dataObj);
  } else {
    hasil = window.simpanPasarBaru(dataObj);
  }

  if (!hasil.success) {
    if (hasil.errors) {
      Object.keys(hasil.errors).forEach((field) => {
        const errEl = form.querySelector(`[data-error-for="pasar${field.charAt(0).toUpperCase()}${field.slice(1)}"]`);
        const inputEl = document.getElementById(`pasar${field.charAt(0).toUpperCase()}${field.slice(1)}`);
        if (errEl) {
          errEl.textContent = hasil.errors[field];
          errEl.classList.remove("hidden");
        }
        if (inputEl) {
          inputEl.classList.add("is-invalid");
        }
      });
    } else if (hasil.message) {
      window.alert(hasil.message);
    }
    return;
  }

  closeModalPasar();
  window.alert(hasil.message);
  renderPasarTable();
}

if (typeof window !== "undefined") {
  window.renderPasar = renderPasar;
}