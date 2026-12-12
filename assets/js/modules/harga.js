function renderHarga() {
  const container = document.getElementById("hargaContent");
  if (!container) return;

  const opsiKecamatan = (window.ambilDaftarKecamatan ? window.ambilDaftarKecamatan() : [])
    .map((kec) => `<option value="${kec}">${kec}</option>`)
    .join("");

  const opsiKategori = (window.ambilDaftarKategori ? window.ambilDaftarKategori() : [])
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
          <input type="text" id="searchHarga" class="form-input" placeholder="Cari pasar atau komoditas...">
        </div>
        <select id="filterHargaKecamatan" class="form-select">
          <option value="Semua">Semua Kecamatan</option>
          ${opsiKecamatan}
        </select>
        <select id="filterHargaKategori" class="form-select">
          <option value="Semua">Semua Kategori</option>
          ${opsiKategori}
        </select>
        <input type="date" id="filterHargaStartDate" class="form-input" aria-label="Tanggal mulai">
        <input type="date" id="filterHargaEndDate" class="form-input" aria-label="Tanggal akhir">
      </div>
      <button type="button" id="btnAddHarga" class="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Tambah Harga
      </button>
    </div>

    <div class="table-responsive mt-md">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Pasar</th>
            <th>Komoditas</th>
            <th class="col-currency">Harga</th>
            <th>Satuan</th>
            <th class="col-action">Aksi</th>
          </tr>
        </thead>
        <tbody id="hargaTableBody"></tbody>
      </table>
    </div>
  `;

  renderHargaTable();

  const btnAddHarga = document.getElementById("btnAddHarga");
  if (btnAddHarga) {
    btnAddHarga.addEventListener("click", () => openModalHarga("add"));
  }

  const searchInput = document.getElementById("searchHarga");
  const filterKecamatan = document.getElementById("filterHargaKecamatan");
  const filterKategori = document.getElementById("filterHargaKategori");
  const filterStartDate = document.getElementById("filterHargaStartDate");
  const filterEndDate = document.getElementById("filterHargaEndDate");

  if (searchInput) {
    const debouncedSearch = window.debounce(() => renderHargaTable(), 300);
    searchInput.addEventListener("input", debouncedSearch);
  }

  if (filterKecamatan) filterKecamatan.addEventListener("change", renderHargaTable);
  if (filterKategori) filterKategori.addEventListener("change", renderHargaTable);
  if (filterStartDate) filterStartDate.addEventListener("change", renderHargaTable);
  if (filterEndDate) filterEndDate.addEventListener("change", renderHargaTable);

  const tableBody = document.getElementById("hargaTableBody");
  if (tableBody) {
    tableBody.addEventListener("click", handleHargaTableClick);
  }

  const formHarga = document.getElementById("formHarga");
  if (formHarga && !formHarga.dataset.listenerAttached) {
    formHarga.addEventListener("submit", handleHargaFormSubmit);
    formHarga.dataset.listenerAttached = "true";
  }

  const modalHarga = document.getElementById("modalHarga");
  if (modalHarga && !modalHarga.dataset.listenerAttached) {
    modalHarga.querySelectorAll("[data-close-modal='modalHarga']").forEach((btn) => {
      btn.addEventListener("click", closeModalHarga);
    });
    modalHarga.addEventListener("click", (e) => {
      if (e.target === modalHarga) closeModalHarga();
    });
    modalHarga.dataset.listenerAttached = "true";
  }
}

function renderHargaTable() {
  const tbody = document.getElementById("hargaTableBody");
  if (!tbody) return;

  const params = {
    keyword: document.getElementById("searchHarga")?.value || "",
    kecamatan: document.getElementById("filterHargaKecamatan")?.value || "Semua",
    kategori: document.getElementById("filterHargaKategori")?.value || "Semua",
    startDate: document.getElementById("filterHargaStartDate")?.value || "",
    endDate: document.getElementById("filterHargaEndDate")?.value || ""
  };

  const data = window.filterHarga(params);

  if (!data || data.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">Data tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data
    .map((item) => {
      const tanggal = window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal || "-";
      const harga = window.formatRupiah ? window.formatRupiah(item.harga) : item.harga;
      return `
        <tr>
          <td>${tanggal}</td>
          <td>${item.namaPasar || "-"}</td>
          <td>${item.namaKomoditas || "-"}</td>
          <td class="col-currency">${harga}</td>
          <td>${item.satuan || "-"}</td>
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

function handleHargaTableClick(event) {
  const editBtn = event.target.closest(".btn-edit");
  const deleteBtn = event.target.closest(".btn-delete");

  if (editBtn) {
    const id = editBtn.dataset.id;
    openModalHarga("edit", id);
    return;
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    if (!window.confirm("Hapus data harga ini?")) return;

    const hasil = window.hapusHargaData(id);
    if (!hasil.success) {
      window.alert(hasil.message);
      return;
    }

    window.alert(hasil.message);
    renderHargaTable();
  }
}

function populateFormDropdowns() {
  const fieldPasar = document.getElementById("hargaPasar");
  const fieldKomoditas = document.getElementById("hargaKomoditas");
  const fieldSatuan = document.getElementById("hargaSatuan");

  if (fieldPasar) {
    const daftarPasar = window.ambilSemuaPasar ? window.ambilSemuaPasar() : [];
    fieldPasar.innerHTML =
      `<option value="">-- Pilih Pasar --</option>` +
      daftarPasar
        .map((p) => `<option value="${p.id}">${p.nama}</option>`)
        .join("");
  }

  if (fieldKomoditas) {
    const daftarKomoditas = window.ambilKomoditasAktif ? window.ambilKomoditasAktif() : [];
    fieldKomoditas.innerHTML =
      `<option value="">-- Pilih Komoditas --</option>` +
      daftarKomoditas
        .map((k) => `<option value="${k.id}">${k.nama}</option>`)
        .join("");
  }

  if (fieldSatuan) {
    const daftarSatuan = window.ambilSatuanUntukDropdown ? window.ambilSatuanUntukDropdown() : [];
    fieldSatuan.innerHTML =
      `<option value="">-- Pilih Satuan --</option>` +
      daftarSatuan
        .map((s) => `<option value="${s.value}">${s.label}</option>`)
        .join("");
  }
}

function openModalHarga(mode, id = null) {
  const modal = document.getElementById("modalHarga");
  const modalTitle = document.getElementById("modalHargaTitle");
  const form = document.getElementById("formHarga");
  if (!modal || !form) return;

  const fieldPasar = document.getElementById("hargaPasar");
  const fieldKomoditas = document.getElementById("hargaKomoditas");
  const fieldTanggal = document.getElementById("hargaTanggal");
  const fieldNominal = document.getElementById("hargaNominal");
  const fieldSatuan = document.getElementById("hargaSatuan");
  const fieldCatatan = document.getElementById("hargaCatatan");

  populateFormDropdowns();

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  if (mode === "edit" && id) {
    const data = window.ambilHargaById(id);
    if (!data) {
      window.alert("Data harga tidak ditemukan.");
      return;
    }
    if (modalTitle) modalTitle.textContent = "Edit Data Harga";
    if (fieldPasar) fieldPasar.value = data.pasarId || "";
    if (fieldKomoditas) fieldKomoditas.value = data.komoditasId || "";
    if (fieldTanggal) fieldTanggal.value = data.tanggal || "";
    if (fieldNominal) fieldNominal.value = data.harga || "";
    if (fieldSatuan) fieldSatuan.value = data.satuan || "";
    if (fieldCatatan) fieldCatatan.value = data.catatan || "";
    form.dataset.id = id;
  } else {
    if (modalTitle) modalTitle.textContent = "Tambah Data Harga";
    form.reset();
    delete form.dataset.id;
    if (fieldTanggal) {
      fieldTanggal.value = window.getTodayDate ? window.getTodayDate() : "";
    }
  }

  modal.classList.remove("hidden");
  if (fieldPasar) fieldPasar.focus();
}

function closeModalHarga() {
  const modal = document.getElementById("modalHarga");
  const form = document.getElementById("formHarga");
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

function handleHargaFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const dataObj = {
    pasarId: document.getElementById("hargaPasar")?.value || "",
    komoditasId: document.getElementById("hargaKomoditas")?.value || "",
    tanggal: document.getElementById("hargaTanggal")?.value || "",
    harga: document.getElementById("hargaNominal")?.value || "",
    satuan: document.getElementById("hargaSatuan")?.value || "",
    catatan: document.getElementById("hargaCatatan")?.value.trim() || ""
  };

  form.querySelectorAll(".form-error-message").forEach((el) => {
    el.textContent = "";
    el.classList.add("hidden");
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  const errorFieldMap = {
    pasarId: "hargaPasar",
    komoditasId: "hargaKomoditas",
    satuan: "hargaSatuan",
    tanggal: "hargaTanggal",
    harga: "hargaNominal"
  };

  const id = form.dataset.id;
  let hasil;
  if (id) {
    hasil = window.perbaruiHarga(id, dataObj);
  } else {
    hasil = window.simpanHargaBaru(dataObj);
  }

  if (!hasil.success) {
    if (hasil.errors && Object.keys(hasil.errors).length > 0) {
      Object.keys(hasil.errors).forEach((field) => {
        const htmlFieldId = errorFieldMap[field];
        if (!htmlFieldId) return;
        const errEl = form.querySelector(`[data-error-for="${htmlFieldId}"]`);
        const inputEl = document.getElementById(htmlFieldId);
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

  closeModalHarga();
  window.alert(hasil.message);
  renderHargaTable();
}

if (typeof window !== "undefined") {
  window.renderHarga = renderHarga;
}