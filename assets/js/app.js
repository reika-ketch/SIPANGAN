function bootstrapApp() {
  try {
    if (typeof window.initStorage === "function") {
      window.initStorage();
    }

    if (typeof window.initAuth === "function") {
      window.initAuth();
    }

    if (typeof window.initNavigation === "function") {
      window.initNavigation();
    }
  } catch (error) {
    console.error("Gagal menginisialisasi aplikasi:", error);
  }
}

document.addEventListener("DOMContentLoaded", bootstrapApp);

if (typeof window !== "undefined") {
  window.bootstrapApp = bootstrapApp;
}