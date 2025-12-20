// Business Logic Layer - OOP Version

import bannerRepository from "../repositories/banner.repository.js";

class BannerService {
  parseBoolean(value, defaultValue = false) {
    if (value === undefined || value === null || value === "") {
      return defaultValue;
    }
    if (typeof value === "boolean") return value;

    const lower = String(value).toLowerCase();
    if (["true", "1", "yes"].includes(lower)) return true;
    if (["false", "0", "no"].includes(lower)) return false;

    return defaultValue;
  }

  normalizeImagePath(filePath) {
    if (!filePath) return null;
    const normalized = filePath.replace(/\\/g, "/");
    return normalized.startsWith("/") ? normalized : `/${normalized}`;
  }

  async getAll() {
    return bannerRepository.findAll();
  }

  async getById(bannerId) {
    const banner = await bannerRepository.findById(bannerId);
    if (!banner) {
      throw new Error("Banner tidak ditemukan");
    }
    return banner;
  }

  async getActive() {
    return bannerRepository.findActive();
  }

  async create(payload) {
    const { judul, tautan, isAktif, file, adminId } = payload;

    if (!adminId) throw new Error("Admin tidak valid");
    if (!judul) throw new Error("Judul banner wajib diisi");
    if (!file) throw new Error("Gambar banner wajib diupload");

    const bannerData = {
      judul,
      tautan: tautan || null,
      isAktif: this.parseBoolean(isAktif, false),
      gambar: this.normalizeImagePath(file.path),
      adminId,
    };

    return bannerRepository.create(bannerData);
  }

  async update(bannerId, payload) {
    const existing = await bannerRepository.findById(bannerId);
    if (!existing) {
      throw new Error("Banner tidak ditemukan");
    }

    const bannerData = {
      judul: payload.judul ?? existing.judul,
      tautan: payload.tautan ?? existing.tautan,
      isAktif:
        payload.isAktif !== undefined
          ? this.parseBoolean(payload.isAktif, existing.isAktif)
          : existing.isAktif,
      gambar: payload.file
        ? this.normalizeImagePath(payload.file.path)
        : undefined,
      adminId: payload.adminId ?? existing.admin_id,
    };

    return bannerRepository.updateById(bannerId, bannerData);
  }

  async delete(bannerId) {
    const existing = await bannerRepository.findById(bannerId);
    if (!existing) {
      throw new Error("Banner tidak ditemukan");
    }

    return bannerRepository.deleteById(bannerId);
  }
}

export default new BannerService();
