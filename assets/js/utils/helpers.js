function deepClone(obj) {
  if (obj === null || obj === undefined) return obj;
  return JSON.parse(JSON.stringify(obj));
}

function debounce(func, delay = 300) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function sortArrayOfObjects(array, key, order = "asc") {
  if (!Array.isArray(array)) return [];
  const cloned = deepClone(array);
  const multiplier = order === "desc" ? -1 : 1;

  cloned.sort((a, b) => {
    const valA = a ? a[key] : undefined;
    const valB = b ? b[key] : undefined;

    if (valA === undefined || valA === null) return 1;
    if (valB === undefined || valB === null) return -1;

    const numA = Number(valA);
    const numB = Number(valB);
    if (!isNaN(numA) && !isNaN(numB) && valA !== "" && valB !== "") {
      return (numA - numB) * multiplier;
    }

    const strA = String(valA).toLowerCase();
    const strB = String(valB).toLowerCase();
    if (strA < strB) return -1 * multiplier;
    if (strA > strB) return 1 * multiplier;
    return 0;
  });

  return cloned;
}

function truncateText(text, maxLength = 30) {
  if (text === null || text === undefined || String(text).trim() === "") {
    return "-";
  }
  const str = String(text);
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}...`;
}

function getTodayDate() {
  const now = new Date();
  const tahun = now.getFullYear();
  const bulan = String(now.getMonth() + 1).padStart(2, "0");
  const hari = String(now.getDate()).padStart(2, "0");
  return `${tahun}-${bulan}-${hari}`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadBase64File(base64Data, filename, contentType) {
  const cleaned = String(base64Data).replace(/^data:.*?;base64,/, "");
  const binaryString = atob(cleaned);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: contentType || "application/octet-stream" });
  downloadBlob(blob, filename);
}

if (typeof window !== "undefined") {
  window.deepClone = deepClone;
  window.debounce = debounce;
  window.sortArrayOfObjects = sortArrayOfObjects;
  window.truncateText = truncateText;
  window.getTodayDate = getTodayDate;
  window.downloadBlob = downloadBlob;
  window.downloadBase64File = downloadBase64File;
}