function updateActiveMenu(pageName) {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === `#${pageName}`) {
      link.classList.add("active");
    }
  });
}

function updatePageTitle(pageName) {
  const pageTitle = document.getElementById("pageTitle");
  if (!pageTitle) return;

  const titleMap = {
    dashboard: "Dashboard",
    pasar: "Data Pasar",
    komoditas: "Data Komoditas",
    satuan: "Data Satuan",
    harga: "Input & Data Harga",
    riwayat: "Riwayat Harga",
    import: "Import Data",
    laporan: "Laporan",
    pengaturan: "Pengaturan"
  };

  pageTitle.textContent = titleMap[pageName] || "Dashboard";
}

function renderPage(pageName) {
  const namaHalaman = pageName || "dashboard";

  updateActiveMenu(namaHalaman);
  updatePageTitle(namaHalaman);

  const sections = document.querySelectorAll(".page-section");
  sections.forEach((section) => section.classList.add("hidden"));

  const targetSection = document.getElementById(`page-${namaHalaman}`);
  if (targetSection) {
    targetSection.classList.remove("hidden");
  }

  switch (namaHalaman) {
    case "dashboard":
      if (typeof window.renderDashboard === "function") window.renderDashboard();
      break;
    case "pasar":
      if (typeof window.renderPasar === "function") window.renderPasar();
      break;
    case "komoditas":
      if (typeof window.renderKomoditas === "function") window.renderKomoditas();
      break;
    case "satuan":
      if (typeof window.renderSatuan === "function") window.renderSatuan();
      break;
    case "harga":
      if (typeof window.renderHarga === "function") window.renderHarga();
      break;
    case "riwayat":
      if (typeof window.renderRiwayat === "function") window.renderRiwayat();
      break;
    case "import":
      if (typeof window.renderImport === "function") window.renderImport();
      break;
    case "laporan":
      if (typeof window.renderLaporan === "function") window.renderLaporan();
      break;
    case "pengaturan":
      if (typeof window.renderPengaturan === "function") window.renderPengaturan();
      break;
    default:
      if (typeof window.renderDashboard === "function") window.renderDashboard();
      break;
  }

  const appContent = document.getElementById("appContent");
  if (appContent) {
    appContent.scrollTop = 0;
  }
}

function handleHashChange() {
  const hash = window.location.hash || "";
  const pageName = hash ? hash.replace(/^#/, "") : "dashboard";
  renderPage(pageName || "dashboard");
}

function initNavigation() {
  window.addEventListener("hashchange", handleHashChange);
  handleHashChange();
}

if (typeof window !== "undefined") {
  window.updateActiveMenu = updateActiveMenu;
  window.updatePageTitle = updatePageTitle;
  window.renderPage = renderPage;
  window.handleHashChange = handleHashChange;
  window.initNavigation = initNavigation;
}