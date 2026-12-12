function renderKomoditas() {
  const container = document.getElementById("komoditasContent");
  if (!container) return;

  const opsiKategori = (window.KATEGORI_KOMODITAS || [])
    .map((kat) => `<option value="${kat}">${kat}</option>`)
    .join("");

  container.innerHTML = `
    <div class="page-header">
      <div class="toolbar">
        <div class="search-bar">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" id="searchKomoditas" class="form-input" placeholder="Cari nama komoditas...">
        </div>
        <select id="filterKomoditasKategori" class="form-select">
          <option value="Semua">Semua Kategori</option>
          ${opsiKategori}
        </select>
        <select id="filterKomoditasStatus" class="form-select">
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>
      </div>
      <button type="button" id="btnAddKomoditas" class="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Tambah Komoditas
      </button>
    </div>

    <div class="table-responsive mt-md">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th>Nama Komoditas</th>
            <th>Kategori</th>
            <th>Satuan</th>
            <th>Status</th>
            <th class="col-action" style="width: 100px;">Aksi</th>
          </tr>
        </thead>
        <tbody id="komoditasTableBody"></tbody>
      </table>
    </div>
  `;

  renderKomoditasTable();

  const btnAddKomoditas = document.getElementById("btnAddKomoditas");
  if (btnAddKomoditas) {
    btnAddKomoditas.addEventListener("click", () => openModalKomoditas("add"));
  }

  const searchInput = document.getElementById("searchKomoditas");
  const filterKategori = document.getElementById("filterKomoditasKategori");
  const filterStatus = document.getElementById("filterKomoditasStatus");

  if (searchInput) {
    const debouncedSearch = window.debounce(() => renderKomoditasTable(), 300);
    searchInput.addEventListener("input", debouncedSearch);
  }

  if (filterKategori) {
    filterKategori.addEventListener("change", renderKomoditasTable);
  }

  if (filterStatus) {
    filterStatus.addEventListener("change", renderKomoditasTable);
  }

  const tableBody = document.getElementById("komoditasTableBody");
  if (tableBody) {
    tableBody.addEventListener("click", handleKomoditasTableClick);
  }

  const formKomoditas = document.getElementById("formKomoditas");
  if (formKomoditas && !formKomoditas.dataset.listenerAttached) {
    formKomoditas.addEventListener("submit", handleKomoditasFormSubmit);
    formKomoditas.dataset.listenerAttached = "true";
  }

  const modalKomoditas = document.getElementById("modalKomoditas");
  if (modalKomoditas && !modalKomoditas.dataset.listenerAttached) {
    modalKomoditas.querySelectorAll("[data-close-modal='modalKomoditas']").forEach((btn) => {
      btn.addEventListener("click", closeModalKomoditas);
    });
    modalKomoditas.addEventListener("click", (e) => {
      if (e.target === modalKomoditas) closeModalKomoditas();
    });
    modalKomoditas.dataset.listenerAttached = "true";
  }
}

function renderKomoditasTable() {
  const tbody = document.getElementById("komoditasTableBody");
  if (!tbody) return;

  const keyword = document.getElementById("searchKomoditas")?.value || "";
  const kategori = document.getElementById("filterKomoditasKategori")?.value || "Semua";
  const status = document.getElementById("filterKomoditasStatus")?.value || "Semua";

  const data = window.filterDanCariKomoditas(keyword, kategori, status);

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
          <td><span class="badge badge-kategori">${item.kategori || "-"}</span></td>
          <td>${item.satuan || "-"}</td>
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

function handleKomoditasTableClick(event) {
  const editBtn = event.target.closest(".btn-edit");
  const deleteBtn = event.target.closest(".btn-delete");

  if (editBtn) {
    const id = editBtn.dataset.id;
    openModalKomoditas("edit", id);
    return;
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    if (!window.confirm("Hapus data komoditas ini?")) return;

    const hasil = window.hapusKomoditasData(id);
    if (!hasil.success) {
      window.alert(hasil.message);
      return;
    }

    window.alert(hasil.message);
    renderKomoditasTable();
  }
}

function openModalKomoditas(mode, id = null) {
  const modal = document.getElementById("modalKomoditas");
  const modalTitle = document.getElementById("modalKomoditasTitle");
  const form = document.getElementById("formKomoditas");
  if (!modal || !form) return;

  const fieldNama = document.getElementById("komoditasNama");
  const fieldKategori = document.getElementById("komoditasKategori");
  const fieldSatuan = document.getElementById("komoditasSatuan");
  const fieldStatus = document.getElementById("komoditasStatus");

  const daftarKategori = window.KATEGORI_KOMODITAS || [];
  if (fieldKategori) {
    fieldKategori.innerHTML =
      `<option value="">-- Pilih Kategori --</option>` +
      daftarKategori.map((kat) => `<option value="${kat}">${kat}</option>`).join("");
  }

  const daftarSatuan = window.SATUAN_PENGUKURAN || [];
  if (fieldSatuan) {
    fieldSatuan.innerHTML =
      `<option value="">-- Pilih Satuan --</option>` +
      daftarSatuan
        .map((sat) => `<option value="${sat.label}">${sat.label}</option>`)
        .join("");
  }

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  if (mode === "edit" && id) {
    const data = window.ambilKomoditasById(id);
    if (!data) {
      window.alert("Data komoditas tidak ditemukan.");
      return;
    }
    if (modalTitle) modalTitle.textContent = "Edit Komoditas";
    if (fieldNama) fieldNama.value = data.nama || "";
    if (fieldKategori) fieldKategori.value = data.kategori || "";
    if (fieldSatuan) fieldSatuan.value = data.satuan || "";
    if (fieldStatus) fieldStatus.value = data.status || "Aktif";
    form.dataset.id = id;
  } else {
    if (modalTitle) modalTitle.textContent = "Tambah Komoditas";
    form.reset();
    delete form.dataset.id;
    if (fieldStatus) fieldStatus.value = "Aktif";
  }

  modal.classList.remove("hidden");
  if (fieldNama) fieldNama.focus();
}

function closeModalKomoditas() {
  const modal = document.getElementById("modalKomoditas");
  const form = document.getElementById("formKomoditas");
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

function handleKomoditasFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const dataObj = {
    nama: document.getElementById("komoditasNama")?.value.trim() || "",
    kategori: document.getElementById("komoditasKategori")?.value || "",
    satuan: document.getElementById("komoditasSatuan")?.value || "",
    status: document.getElementById("komoditasStatus")?.value || ""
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
    hasil = window.perbaruiKomoditas(id, dataObj);
  } else {
    hasil = window.simpanKomoditasBaru(dataObj);
  }

  if (!hasil.success) {
    if (hasil.errors) {
      Object.keys(hasil.errors).forEach((field) => {
        const fieldCapitalized = field.charAt(0).toUpperCase() + field.slice(1);
        const errEl = form.querySelector(`[data-error-for="komoditas${fieldCapitalized}"]`);
        const inputEl = document.getElementById(`komoditas${fieldCapitalized}`);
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

  closeModalKomoditas();
  window.alert(hasil.message);
  renderKomoditasTable();
}

if (typeof window !== "undefined") {
  window.renderKomoditas = renderKomoditas;
}