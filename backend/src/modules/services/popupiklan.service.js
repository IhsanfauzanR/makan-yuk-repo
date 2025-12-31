// src/modules/services/popupiklan.service.js

import PopupIklanRepository from "../repositories/popupiklan.repository.js";

export default class PopupIklanService {
  constructor() {
    this.popupIklanRepository = new PopupIklanRepository();
  }

  // helper parse boolean (konsisten dengan banner)
  parseBoolean(value, defaultValue = false) {
    if (value === undefined || value === null || value === "") return defaultValue;
    if (typeof value === "boolean") return value;

    const lower = String(value).toLowerCase();
    if (["true", "1", "yes"].includes(lower)) return true;
    if (["false", "0", "no"].includes(lower)) return false;

    return defaultValue;
  }

  // helper normalisasi path gambar
  normalizeImagePath(filePath) {
    if (!filePath) return null;
    const normalized = filePath.replace(/\\/g, "/");
    return normalized.startsWith("/") ? normalized : `/${normalized}`;
  }

  // =========================
  // GET ALL (ADMIN)
  // =========================
  async getAllPopupIklan() {
    const data = await this.popupIklanRepository.findAllPopupIklan();
    return { status: true, code: 200, data };
  }

  // =========================
  // GET DETAIL (ADMIN)
  // =========================
  async getDetailPopupIklan(id) {
    const popup = await this.popupIklanRepository.findByIdPopupIklan(id);

    if (!popup) {
      return { status: false, code: 404, message: "Popup iklan tidak ditemukan" };
    }

    return { status: true, code: 200, data: popup };
  }

  // =========================
  // GET ACTIVE (PUBLIC)
  // =========================
  async getActivePopupIklan() {
    const data = await this.popupIklanRepository.findActivePopupIklan();
    return { status: true, code: 200, data };
  }

  // =========================
  // CREATE
  // =========================
  async createPopupIklan(payload) {
    const { judul, deskripsi, isAktif, file, adminId } = payload;

    if (!adminId) {
      return { status: false, code: 400, message: "Admin tidak valid" };
    }

    if (!judul) {
      return { status: false, code: 400, message: "Judul popup wajib diisi" };
    }

    if (!file) {
      return { status: false, code: 400, message: "Gambar popup wajib diupload" };
    }

    const activeValue = this.parseBoolean(isAktif, false);

    // RULE SDD: hanya 1 popup aktif
    if (activeValue === true) {
      await this.popupIklanRepository.deactivateAllPopupIklan();
    }

    const data = await this.popupIklanRepository.createPopupIklan({
      judul,
      deskripsi: deskripsi ?? null,
      gambar: this.normalizeImagePath(file.path),
      isAktif: activeValue,
      adminId,
    });

    return { status: true, code: 201, data };
  }

  // =========================
  // UPDATE (JSON ONLY)
  // =========================
  async updatePopupIklan(id, payload) {
    const exist = await this.popupIklanRepository.findByIdPopupIklan(id);

    if (!exist) {
      return { status: false, code: 404, message: "Popup iklan tidak ditemukan" };
    }

    const isAktifParsed =
      payload.isAktif !== undefined
        ? this.parseBoolean(payload.isAktif, exist.isAktif)
        : exist.isAktif;

    // RULE SDD: hanya 1 popup aktif
    if (isAktifParsed === true) {
      await this.popupIklanRepository.deactivateAllPopupIklanExcept(id);
    }

    const data = await this.popupIklanRepository.updatePopupIklan(id, {
    judul: payload.judul ?? exist.judul,
    deskripsi: payload.deskripsi ?? exist.deskripsi,
    isAktif: isAktifParsed,
    gambar: payload.file
        ? this.normalizeImagePath(payload.file.path)
        : undefined,
    admin_id: payload.adminId ?? exist.admin_id,
    });


    return { status: true, code: 200, data };
  }

  // =========================
  // DELETE
  // =========================
  async deletePopupIklan(id) {
    const exist = await this.popupIklanRepository.findByIdPopupIklan(id);

    if (!exist) {
      return { status: false, code: 404, message: "Popup iklan tidak ditemukan" };
    }

    await this.popupIklanRepository.deletePopupIklan(id);

    return {
      status: true,
      code: 200,
      message: "Popup iklan berhasil dihapus",
    };
  }
}
