const appState = {
  isLoggedIn: false,
  activePage: "dashboard",
  data: {
    pasar: [],
    komoditas: [],
    satuan: [],
    harga: []
  },
  filters: {
    pasar: { search: "", kecamatan: "Semua", status: "Semua" },
    komoditas: { search: "", kategori: "Semua", status: "Semua" },
    harga: { search: "", kecamatan: "Semua", kategori: "Semua", startDate: "", endDate: "" }
  }
};

function initState() {
  if (typeof window.getLoginStatus === "function") {
    appState.isLoggedIn = window.getLoginStatus();
  }
  refreshDataPasar();
  refreshDataKomoditas();
  refreshDataSatuan();
  refreshDataHarga();
}

function getState() {
  return appState;
}

function setActivePage(pageName) {
  appState.activePage = pageName || "dashboard";
}

function refreshDataPasar() {
  if (typeof window.getPasar === "function") {
    appState.data.pasar = window.getPasar() || [];
  }
  return appState.data.pasar;
}

function refreshDataKomoditas() {
  if (typeof window.getKomoditas === "function") {
    appState.data.komoditas = window.getKomoditas() || [];
  }
  return appState.data.komoditas;
}

function refreshDataSatuan() {
  if (typeof window.getSatuan === "function") {
    appState.data.satuan = window.getSatuan() || [];
  }
  return appState.data.satuan;
}

function refreshDataHarga() {
  if (typeof window.getHarga === "function") {
    appState.data.harga = window.getHarga() || [];
  }
  return appState.data.harga;
}

function setFilter(pageName, filterKey, filterValue) {
  if (!appState.filters[pageName]) return;
  if (!(filterKey in appState.filters[pageName])) return;
  appState.filters[pageName][filterKey] = filterValue;
}

function resetFilter(pageName) {
  if (!appState.filters[pageName]) return;

  if (pageName === "pasar") {
    appState.filters.pasar = { search: "", kecamatan: "Semua", status: "Semua" };
  } else if (pageName === "komoditas") {
    appState.filters.komoditas = { search: "", kategori: "Semua", status: "Semua" };
  } else if (pageName === "harga") {
    appState.filters.harga = {
      search: "",
      kecamatan: "Semua",
      kategori: "Semua",
      startDate: "",
      endDate: ""
    };
  }
}

if (typeof window !== "undefined") {
  window.appState = appState;
  window.initState = initState;
  window.getState = getState;
  window.setActivePage = setActivePage;
  window.refreshDataPasar = refreshDataPasar;
  window.refreshDataKomoditas = refreshDataKomoditas;
  window.refreshDataSatuan = refreshDataSatuan;
  window.refreshDataHarga = refreshDataHarga;
  window.setFilter = setFilter;
  window.resetFilter = resetFilter;
}