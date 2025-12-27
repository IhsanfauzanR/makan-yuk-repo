// src/modules/services/banner.service.js

import BannerRepository from "../repositories/banner.repository.js";

export default class BannerService {
  constructor() {
    this.bannerRepository = new BannerRepository();
  }

  parseBoolean(value, defaultValue = false) {
    if (value === undefined || value === null || value === "") return defaultValue;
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

  async getAllBannerIklan() {
    const data = await this.bannerRepository.findAllBannerIklan();
    return { status: true, code: 200, data };
  }

  async getDetailBannerIklan(id) {
    const banner = await this.bannerRepository.findByIdBannerIklan(id);

    if (!banner) {
      return { status: false, code: 404, message: "Banner tidak ditemukan" };
    }

    return { status: true, code: 200, data: banner };
  }

  async getActiveBannerIklan() {
    const data = await this.bannerRepository.findActiveBannerIklan();
    return { status: true, code: 200, data };
  }

  async createBannerIklan(payload) {
    const { judul, tautan, isAktif, file, adminId } = payload;

    if (!adminId) {
      return { status: false, code: 400, message: "Admin tidak valid" };
    }
    if (!judul) {
      return { status: false, code: 400, message: "Judul banner wajib diisi" };
    }
    if (!file) {
      return { status: false, code: 400, message: "Gambar banner wajib diupload" };
    }

    const data = await this.bannerRepository.createBannerIklan({
      judul,
      tautan: tautan || null,
      isAktif: this.parseBoolean(isAktif, false),
      gambar: this.normalizeImagePath(file.path),
      adminId,
    });

    return { status: true, code: 201, data };
  }

  async updateBannerIklan(id, payload) {
    const exist = await this.bannerRepository.findByIdBannerIklan(id);

    if (!exist) {
      return { status: false, code: 404, message: "Banner tidak ditemukan" };
    }

    const data = await this.bannerRepository.updateBannerIklan(id, {
      judul: payload.judul ?? exist.judul,
      tautan: payload.tautan ?? exist.tautan,
      isAktif:
        payload.isAktif !== undefined
          ? this.parseBoolean(payload.isAktif, exist.isAktif)
          : exist.isAktif,
      gambar: payload.file
        ? this.normalizeImagePath(payload.file.path)
        : undefined,
      admin_id: payload.adminId ?? exist.admin_id,
    });

    return { status: true, code: 200, data };
  }

  async deleteBannerIklan(id) {
    const exist = await this.bannerRepository.findByIdBannerIklan(id);

    if (!exist) {
      return { status: false, code: 404, message: "Banner tidak ditemukan" };
    }

    await this.bannerRepository.deleteBannerIklan(id);
    return { status: true, code: 200, message: "Banner berhasil dihapus" };
  }
}
