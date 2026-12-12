function renderDashboard() {
  console.log("Fungsi renderDashboard berhasil dipanggil!");
  
  const container = document.getElementById("dashboardContent");
  
  if (container) {
    container.innerHTML = `
      <div style="padding: 20px; background: #E6A817; color: black; border-radius: 8px;">
        <h2>Dashboard Berhasil Dimuat!</h2>
        <p>Kalau tulisan ini muncul, berarti masalahnya ada di kode grafik kita kemarin.</p>
      </div>
    `;
  } else {
    console.error("WADUH! Elemen id='dashboardContent' tidak ditemukan di index.html!");
  }
}

if (typeof window !== "undefined") {
  window.renderDashboard = renderDashboard;
}
