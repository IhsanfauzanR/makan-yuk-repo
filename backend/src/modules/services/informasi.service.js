import {
  findInformasi,
  createInformasiDefault,
  updateInformasi,
} from "../repositories/informasi.repository.js";

// normalisasi path file (Windows => slash)
const normalizeImagePath = (filePath) => {
  if (!filePath) return null;
  const normalized = filePath.replace(/\\/g, "/");
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
};

// ===============================
// GET INFORMASI RESTORAN
// ===============================
const getInformasiService = async () => {
  let info = await findInformasi();

  // Jika belum ada row → buat default sekali
  if (!info) {
    info = await createInformasiDefault();
  }

  return info;
};

// ===============================
// UPDATE INFORMASI RESTORAN
// ===============================
const updateInformasiService = async (payload) => {
  const {
    jam_buka,
    visi,
    misi,
    latar_belakang,
    adminId,
    logoFile,
    favIconFile,
  } = payload;

  // Validasi wajib
  if (!jam_buka) throw new Error("Jam buka wajib diisi");
  if (!visi) throw new Error("Visi wajib diisi");
  if (!adminId) throw new Error("Admin tidak valid");

  // Ambil data awal untuk merge
  let info = await findInformasi();
  if (!info) {
    info = await createInformasiDefault();
  }

  // Normalisasi file
  const logoPath = logoFile ? normalizeImagePath(logoFile.path) : info.logo;
  const favIconPath = favIconFile
    ? normalizeImagePath(favIconFile.path)
    : info.fav_icon;

  // Build data update
  const dataToUpdate = {
    logo: logoPath,
    fav_icon: favIconPath,
    jam_buka,
    visi,
    misi: misi ?? info.misi,
    latar_belakang: latar_belakang ?? info.latar_belakang,
    admin_id: adminId,
  };

  // Update database
  const updatedInfo = await updateInformasi(dataToUpdate);
  return updatedInfo;
};

export { getInformasiService, updateInformasiService };
