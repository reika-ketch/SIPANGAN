function generateLaporanHargaPDF(dataHarga, filterInfo) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    console.error("jsPDF library tidak tersedia");
    return;
  }

  const pdf = new window.jspdf.jsPDF("l", "mm", "a4");
  const pageWidth = 297;
  const pageHeight = 210;
  const marginX = 14;

  const info = filterInfo || {};
  const judulLaporan = info.judulLaporan || "Laporan Data Harga Pangan";
  const periodeText = info.periodeText || "-";
  const appInfo = window.APP_INFO || { fullName: "Sistem Informasi Pemantauan Harga Pangan" };
  const daftarHarga = Array.isArray(dataHarga) ? dataHarga : [];

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.setTextColor(30, 41, 59);
  pdf.text(appInfo.fullName, pageWidth / 2, 15, { align: "center" });

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text(judulLaporan, pageWidth / 2, 22, { align: "center" });

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(80, 80, 80);
  pdf.text(`Periode: ${periodeText}`, pageWidth / 2, 28, { align: "center" });

  pdf.setDrawColor(30, 41, 59);
  pdf.setLineWidth(0.8);
  pdf.line(marginX, 32, pageWidth - marginX, 32);

  const bodyData = daftarHarga.map((item, index) => [
    index + 1,
    item.namaPasar || "-",
    item.namaKomoditas || "-",
    window.formatTanggal ? window.formatTanggal(item.tanggal) : item.tanggal || "-",
    window.formatRupiah ? window.formatRupiah(item.harga) : item.harga || 0,
    item.satuan || "-"
  ]);

  pdf.autoTable({
    head: [["No.", "Pasar", "Komoditas", "Tanggal", "Harga (Rp)", "Satuan"]],
    body: bodyData,
    startY: 38,
    margin: { left: marginX, right: marginX },
    theme: "grid",
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
      fontSize: 9
    },
    styles: {
      font: "helvetica",
      fontSize: 9,
      cellPadding: 3,
      textColor: [40, 40, 40],
      lineColor: [200, 200, 200],
      lineWidth: 0.2
    },
    columnStyles: {
      0: { cellWidth: 15, halign: "center" },
      3: { halign: "center" },
      4: { halign: "right" }
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    }
  });

  const finalY = pdf.lastAutoTable ? pdf.lastAutoTable.finalY : 38;
  let summaryY = finalY + 10;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(60, 60, 60);

  pdf.text(`Total Data: ${daftarHarga.length}`, marginX, summaryY);

  if (daftarHarga.length > 0) {
    const totalHarga = daftarHarga.reduce((acc, item) => {
      const nilai = Number(item.harga);
      return acc + (isNaN(nilai) ? 0 : nilai);
    }, 0);
    const rataRata = totalHarga / daftarHarga.length;
    const rataRataText = window.formatRupiah
      ? window.formatRupiah(Math.round(rataRata))
      : rataRata;
    pdf.text(`Rata-rata Harga: ${rataRataText}`, marginX, summaryY + 5);
  }

  const totalPages = pdf.internal.getNumberOfPages();
  const disclaimer =
    "Laporan ini dihasilkan oleh sistem prototipe SIPANGAN. Data bersifat simulasi (dummy) dan bukan data resmi.";

  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(7);
    pdf.setTextColor(120, 120, 120);
    pdf.text(disclaimer, marginX, pageHeight - 8);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Halaman ${i} dari ${totalPages}`, pageWidth - marginX, pageHeight - 8, {
      align: "right"
    });
  }

  const tanggalHariIni = window.getTodayDate
    ? window.getTodayDate()
    : new Date().toISOString().slice(0, 10);
  pdf.save(`Laporan_SIPANGAN_${tanggalHariIni}.pdf`);
}

if (typeof window !== "undefined") {
  window.pdfService = {
    generateLaporanHargaPDF: generateLaporanHargaPDF
  };
}