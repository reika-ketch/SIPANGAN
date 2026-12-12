const DB_PASAR = "DB_PASAR";
const DB_KOMODITAS = "DB_KOMODITAS";
const DB_SATUAN = "DB_SATUAN";
const DB_HARGA = "DB_HARGA";

let isLoggedInMemory = false;

function safeParse(jsonString, fallback) {
  if (jsonString === null || jsonString === undefined) return fallback;
  try {
    const parsed = JSON.parse(jsonString);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
}

function initStorage() {
  if (localStorage.getItem(DB_PASAR) === null) {
    localStorage.setItem(DB_PASAR, JSON.stringify(window.dataPasar || []));
  }
  if (localStorage.getItem(DB_KOMODITAS) === null) {
    localStorage.setItem(DB_KOMODITAS, JSON.stringify(window.dataKomoditas || []));
  }
  if (localStorage.getItem(DB_SATUAN) === null) {
    localStorage.setItem(DB_SATUAN, JSON.stringify(window.dataSatuan || []));
  }
  if (localStorage.getItem(DB_HARGA) === null) {
    localStorage.setItem(DB_HARGA, JSON.stringify(window.dataHarga || []));
  }
}

function resetData() {
  localStorage.removeItem(DB_PASAR);
  localStorage.removeItem(DB_KOMODITAS);
  localStorage.removeItem(DB_SATUAN);
  localStorage.removeItem(DB_HARGA);
  initStorage();
}

function getPasar() {
  return safeParse(localStorage.getItem(DB_PASAR), []);
}

function addPasar(dataBaru) {
  const dataLama = getPasar();
  const newId = window.generateSequentialId("PSR", dataLama);
  const item = Object.assign({}, dataBaru, { id: newId });
  dataLama.push(item);
  localStorage.setItem(DB_PASAR, JSON.stringify(dataLama));
  return item;
}

function updatePasar(id, dataUpdate) {
  const dataLama = getPasar();
  const updated = dataLama.map((item) =>
    item.id === id ? Object.assign({}, item, dataUpdate, { id: item.id }) : item
  );
  localStorage.setItem(DB_PASAR, JSON.stringify(updated));
  return updated.find((item) => item.id === id) || null;
}

function deletePasar(id) {
  const dataLama = getPasar();
  const filtered = dataLama.filter((item) => item.id !== id);
  localStorage.setItem(DB_PASAR, JSON.stringify(filtered));
  return filtered;
}

function getKomoditas() {
  return safeParse(localStorage.getItem(DB_KOMODITAS), []);
}

function addKomoditas(dataBaru) {
  const dataLama = getKomoditas();
  const newId = window.generateSequentialId("KMD", dataLama);
  const item = Object.assign({}, dataBaru, { id: newId });
  dataLama.push(item);
  localStorage.setItem(DB_KOMODITAS, JSON.stringify(dataLama));
  return item;
}

function updateKomoditas(id, dataUpdate) {
  const dataLama = getKomoditas();
  const updated = dataLama.map((item) =>
    item.id === id ? Object.assign({}, item, dataUpdate, { id: item.id }) : item
  );
  localStorage.setItem(DB_KOMODITAS, JSON.stringify(updated));
  return updated.find((item) => item.id === id) || null;
}

function deleteKomoditas(id) {
  const dataLama = getKomoditas();
  const filtered = dataLama.filter((item) => item.id !== id);
  localStorage.setItem(DB_KOMODITAS, JSON.stringify(filtered));
  return filtered;
}

function getSatuan() {
  return safeParse(localStorage.getItem(DB_SATUAN), []);
}

function addSatuan(dataBaru) {
  const dataLama = getSatuan();
  const newId = window.generateSequentialId("SAT", dataLama);
  const item = Object.assign({}, dataBaru, { id: newId });
  dataLama.push(item);
  localStorage.setItem(DB_SATUAN, JSON.stringify(dataLama));
  return item;
}

function updateSatuan(id, dataUpdate) {
  const dataLama = getSatuan();
  const updated = dataLama.map((item) =>
    item.id === id ? Object.assign({}, item, dataUpdate, { id: item.id }) : item
  );
  localStorage.setItem(DB_SATUAN, JSON.stringify(updated));
  return updated.find((item) => item.id === id) || null;
}

function deleteSatuan(id) {
  const dataLama = getSatuan();
  const filtered = dataLama.filter((item) => item.id !== id);
  localStorage.setItem(DB_SATUAN, JSON.stringify(filtered));
  return filtered;
}

function getHarga() {
  return safeParse(localStorage.getItem(DB_HARGA), []);
}

function addHarga(dataBaru) {
  const dataLama = getHarga();
  const newId = window.generateSequentialId("HGA", dataLama);
  const item = Object.assign({}, dataBaru, {
    id: newId,
    harga: Number(dataBaru.harga)
  });
  dataLama.push(item);
  localStorage.setItem(DB_HARGA, JSON.stringify(dataLama));
  return item;
}

function updateHarga(id, dataUpdate) {
  const dataLama = getHarga();
  const updated = dataLama.map((item) => {
    if (item.id !== id) return item;
    const merged = Object.assign({}, item, dataUpdate, { id: item.id });
    if (merged.harga !== undefined && merged.harga !== null && merged.harga !== "") {
      merged.harga = Number(merged.harga);
    }
    return merged;
  });
  localStorage.setItem(DB_HARGA, JSON.stringify(updated));
  return updated.find((item) => item.id === id) || null;
}

function deleteHarga(id) {
  const dataLama = getHarga();
  const filtered = dataLama.filter((item) => item.id !== id);
  localStorage.setItem(DB_HARGA, JSON.stringify(filtered));
  return filtered;
}

function setLoginStatus(status) {
  isLoggedInMemory = Boolean(status);
  return isLoggedInMemory;
}

function getLoginStatus() {
  return isLoggedInMemory;
}

if (typeof window !== "undefined") {
  window.DB_PASAR = DB_PASAR;
  window.DB_KOMODITAS = DB_KOMODITAS;
  window.DB_SATUAN = DB_SATUAN;
  window.DB_HARGA = DB_HARGA;
  window.safeParse = safeParse;
  window.initStorage = initStorage;
  window.resetData = resetData;
  window.getPasar = getPasar;
  window.addPasar = addPasar;
  window.updatePasar = updatePasar;
  window.deletePasar = deletePasar;
  window.getKomoditas = getKomoditas;
  window.addKomoditas = addKomoditas;
  window.updateKomoditas = updateKomoditas;
  window.deleteKomoditas = deleteKomoditas;
  window.getSatuan = getSatuan;
  window.addSatuan = addSatuan;
  window.updateSatuan = updateSatuan;
  window.deleteSatuan = deleteSatuan;
  window.getHarga = getHarga;
  window.addHarga = addHarga;
  window.updateHarga = updateHarga;
  window.deleteHarga = deleteHarga;
  window.setLoginStatus = setLoginStatus;
  window.getLoginStatus = getLoginStatus;
}