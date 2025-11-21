import {
  findAllBanner,
  findBannerById,
  findActiveBanner,
  createBanner,
  updateBannerById,
  deleteBannerById,
} from "../repositories/banner.repository.js";

const parseBoolean = (value, defaultValue = false) => {
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }
  if (typeof value === "boolean") return value;
  const lower = String(value).toLowerCase();
  if (lower === "true" || lower === "1" || lower === "yes") return true;
  if (lower === "false" || lower === "0" || lower === "no") return false;
  return defaultValue;
};

const normalizeImagePath = (filePath) => {
  if (!filePath) return null;
  const normalized = filePath.replace(/\\/g, "/");
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
};

const getAllBannerService = async () => {
  const banners = await findAllBanner();
  return banners;
};

const getBannerByIdService = async (bannerId) => {
  const banner = await findBannerById(bannerId);
  if (!banner) {
    throw new Error("Banner tidak ditemukan");
  }
  return banner;
};

const getActiveBannerService = async () => {
  const banners = await findActiveBanner();
  return banners;
};

const createBannerService = async (payload) => {
  const { judul, tautan, isAktif, file, adminId } = payload;

  if (!adminId) {
    throw new Error("Admin tidak valid");
  }

  if (!judul) {
    throw new Error("Judul banner wajib diisi");
  }

  if (!file) {
    throw new Error("Gambar banner wajib diupload");
  }

  const isAktifBool = parseBoolean(isAktif, false);
  const gambarPath = normalizeImagePath(file.path);

  const bannerData = {
    judul,
    tautan: tautan || null,
    isAktif: isAktifBool,
    gambar: gambarPath,
    adminId,
  };

  const banner = await createBanner(bannerData);
  return banner;
};

const updateBannerService = async (bannerId, payload) => {
  const { judul, tautan, isAktif, file, adminId } = payload;

  const existingBanner = await findBannerById(bannerId);
  if (!existingBanner) {
    throw new Error("Banner tidak ditemukan");
  }

  const isAktifBool =
    isAktif !== undefined
      ? parseBoolean(isAktif, existingBanner.isAktif)
      : existingBanner.isAktif;

  const gambarPath = file ? normalizeImagePath(file.path) : undefined;

  const bannerData = {
    judul: judul ?? existingBanner.judul,
    tautan: tautan ?? existingBanner.tautan,
    isAktif: isAktifBool,
    gambar: gambarPath,
    adminId: adminId ?? existingBanner.admin_id,
  };

  const updated = await updateBannerById(bannerId, bannerData);
  return updated;
};

const deleteBannerService = async (bannerId) => {
  const existingBanner = await findBannerById(bannerId);
  if (!existingBanner) {
    throw new Error("Banner tidak ditemukan");
  }

  await deleteBannerById(bannerId);
};

export {
  getAllBannerService,
  getBannerByIdService,
  getActiveBannerService,
  createBannerService,
  updateBannerService,
  deleteBannerService,
};
