function mapDataHargaForExport(dataArray) {
  if (!Array.isArray(dataArray)) return [];

  return dataArray.map((item) => {
    const tanggalFormatted = window.formatTanggal
      ? window.formatTanggal(item.tanggal)
      : item.tanggal || "-";

    return {
      "Nama Pasar": item.namaPasar || "-",
      Komoditas: item.namaKomoditas || "-",
      Kategori: item.kategori || "-",
      Tanggal: tanggalFormatted,
      Harga: Number(item.harga) || 0,
      Satuan: item.satuan || "-",
      Catatan: item.catatan || ""
    };
  });
}

function exportToCSV(dataArray, filename = "Data_Harga_SIPANGAN.csv") {
  if (!window.XLSX) {
    console.error("SheetJS (XLSX) library tidak tersedia");
    return;
  }

  const mappedData = mapDataHargaForExport(dataArray);
  const sheet = window.XLSX.utils.json_to_sheet(mappedData);
  const csvString = window.XLSX.utils.sheet_to_csv(sheet);

  const blob = new Blob(["\uFEFF" + csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportToExcel(dataArray, filename = "Data_Harga_SIPANGAN.xlsx") {
  if (!window.XLSX) {
    console.error("SheetJS (XLSX) library tidak tersedia");
    return;
  }

  const mappedData = mapDataHargaForExport(dataArray);
  const sheet = window.XLSX.utils.json_to_sheet(mappedData);

  sheet["!cols"] = [
    { wch: 5 },
    { wch: 20 },
    { wch: 20 },
    { wch: 15 },
    { wch: 12 },
    { wch: 10 },
    { wch: 10 },
    { wch: 25 }
  ];

  const workbook = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(workbook, sheet, "Data Harga");
  window.XLSX.writeFile(workbook, filename);
}

if (typeof window !== "undefined") {
  window.exportService = {
    exportToCSV: exportToCSV,
    exportToExcel: exportToExcel
  };
}