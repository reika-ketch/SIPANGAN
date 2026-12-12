function generateSequentialId(prefix, dataArray, idField = "id") {
  if (!Array.isArray(dataArray) || dataArray.length === 0) {
    return `${prefix}-001`;
  }

  let maxNumber = 0;
  dataArray.forEach((item) => {
    if (!item || typeof item[idField] !== "string") return;
    const parts = item[idField].split("-");
    if (parts.length < 2) return;
    const number = parseInt(parts[1], 10);
    if (!isNaN(number) && number > maxNumber) {
      maxNumber = number;
    }
  });

  return `${prefix}-${String(maxNumber + 1).padStart(3, "0")}`;
}

function generateTimestampId(prefix) {
  return `${prefix}-${Date.now()}`;
}

if (typeof window !== "undefined") {
  window.generateSequentialId = generateSequentialId;
  window.generateTimestampId = generateTimestampId;
}