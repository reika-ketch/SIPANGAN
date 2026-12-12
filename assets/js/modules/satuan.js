function renderSatuan() {
  const container = document.getElementById("satuanContent");
  if (!container) return;

  container.innerHTML = `
    <div class="page-header">
      <div class="toolbar">
        <div class="search-bar">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" id="searchSatuan" class="form-input" placeholder="Cari nama atau simbol satuan...">
        </div>
      </div>
      <button type="button" id="btnAddSatuan" class="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Tambah Satuan
      </button>
    </div>

    <div class="table-responsive mt-md">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th>Nama Satuan</th>
            <th>Simbol</th>
            <th class="col-action" style="width: 100px;">Aksi</th>
          </tr>
        </thead>
        <tbody id="satuanTableBody"></tbody>
      </table>
    </div>
  `;

  renderSatuanTable();

  const btnAddSatuan = document.getElementById("btnAddSatuan");
  if (btnAddSatuan) {
    btnAddSatuan.addEventListener("click", () => openModalSatuan("add"));
  }

  const searchInput = document.getElementById("searchSatuan");
  if (searchInput) {
    const debouncedSearch = window.debounce(() => renderSatuanTable(), 300);
    searchInput.addEventListener("input", debouncedSearch);
  }

  const tableBody = document.getElementById("satuanTableBody");
  if (tableBody) {
    tableBody.addEventListener("click", handleSatuanTableClick);
  }

  const formSatuan = document.getElementById("formSatuan");
  if (formSatuan && !formSatuan.dataset.listenerAttached) {
    formSatuan.addEventListener("submit", handleSatuanFormSubmit);
    formSatuan.dataset.listenerAttached = "true";
  }

  const modalSatuan = document.getElementById("modalSatuan");
  if (modalSatuan && !modalSatuan.dataset.listenerAttached) {
    modalSatuan.querySelectorAll("[data-close-modal='modalSatuan']").forEach((btn) => {
      btn.addEventListener("click", closeModalSatuan);
    });
    modalSatuan.addEventListener("click", (e) => {
      if (e.target === modalSatuan) closeModalSatuan();
    });
    modalSatuan.dataset.listenerAttached = "true";
  }
}

function renderSatuanTable() {
  const tbody = document.getElementById("satuanTableBody");
  if (!tbody) return;

  const keyword = document.getElementById("searchSatuan")?.value || "";
  const data = window.filterDanCariSatuan(keyword);

  if (!data || data.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="4">Data tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data
    .map((item, index) => {
      return `
        <tr>
          <td class="col-center">${index + 1}</td>
          <td>${item.nama || "-"}</td>
          <td><span class="badge badge-kategori font-mono">${item.simbol || "-"}</span></td>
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

function handleSatuanTableClick(event) {
  const editBtn = event.target.closest(".btn-edit");
  const deleteBtn = event.target.closest(".btn-delete");

  if (editBtn) {
    const id = editBtn.dataset.id;
    openModalSatuan("edit", id);
    return;
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    if (!window.confirm("Hapus data satuan ini?")) return;

    const hasil = window.hapusSatuanData(id);
    if (!hasil.success) {
      window.alert(hasil.message);
      return;
    }

    window.alert(hasil.message);
    renderSatuanTable();
  }
}

function openModalSatuan(mode, id = null) {
  const modal = document.getElementById("modalSatuan");
  const modalTitle = document.getElementById("modalSatuanTitle");
  const form = document.getElementById("formSatuan");
  if (!modal || !form) return;

  const fieldNama = document.getElementById("satuanNama");
  const fieldSimbol = document.getElementById("satuanSimbol");

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  if (mode === "edit" && id) {
    const data = window.ambilSatuanById(id);
    if (!data) {
      window.alert("Data satuan tidak ditemukan.");
      return;
    }
    if (modalTitle) modalTitle.textContent = "Edit Satuan";
    if (fieldNama) fieldNama.value = data.nama || "";
    if (fieldSimbol) fieldSimbol.value = data.simbol || "";
    form.dataset.id = id;
  } else {
    if (modalTitle) modalTitle.textContent = "Tambah Satuan";
    form.reset();
    delete form.dataset.id;
  }

  modal.classList.remove("hidden");
  if (fieldNama) fieldNama.focus();
}

function closeModalSatuan() {
  const modal = document.getElementById("modalSatuan");
  const form = document.getElementById("formSatuan");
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

function handleSatuanFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const dataObj = {
    nama: document.getElementById("satuanNama")?.value.trim() || "",
    simbol: document.getElementById("satuanSimbol")?.value.trim() || ""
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
    hasil = window.perbaruiSatuan(id, dataObj);
  } else {
    hasil = window.simpanSatuanBaru(dataObj);
  }

  if (!hasil.success) {
    if (hasil.errors) {
      Object.keys(hasil.errors).forEach((field) => {
        const fieldCapitalized = field.charAt(0).toUpperCase() + field.slice(1);
        const errEl = form.querySelector(`[data-error-for="satuan${fieldCapitalized}"]`);
        const inputEl = document.getElementById(`satuan${fieldCapitalized}`);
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

  closeModalSatuan();
  window.alert(hasil.message);
  renderSatuanTable();
}

if (typeof window !== "undefined") {
  window.renderSatuan = renderSatuan;
}