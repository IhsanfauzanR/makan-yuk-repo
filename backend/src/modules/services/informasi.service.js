// src/modules/services/informasi.service.js
// Business Logic Layer - OOP (Class-based)

import InformasiRepository from "../repositories/informasi.repository.js";

export default class InformasiService {
  constructor() {
    this.informasiRepository = new InformasiRepository();
  }

  normalizeImagePath(filePath) {
    if (!filePath) return null;
    const normalized = filePath.replace(/\\/g, "/");
    return normalized.startsWith("/") ? normalized : `/${normalized}`;
  }

  async getInformasiRestoran() {
    let info = await this.informasiRepository.findFirstInformasiRestoran();

    // single-row pattern
    if (!info) {
      info = await this.informasiRepository.createDefaultInformasiRestoran();
    }

    return info;
  }

  async updateInformasiRestoran(payload) {
    const {
      jam_buka,
      visi,
      misi,
      latar_belakang,
      adminId,
      logoFile,
      favIconFile,
    } = payload;

    if (!jam_buka) throw new Error("Jam buka wajib diisi");
    if (!visi) throw new Error("Visi wajib diisi");
    if (!adminId) throw new Error("Admin tidak valid");

    let info = await this.informasiRepository.findFirstInformasiRestoran();
    if (!info) {
      info = await this.informasiRepository.createDefaultInformasiRestoran();
    }

    const dataToUpdate = {
      logo: logoFile
        ? this.normalizeImagePath(logoFile.path)
        : info.logo,
      fav_icon: favIconFile
        ? this.normalizeImagePath(favIconFile.path)
        : info.fav_icon,
      jam_buka,
      visi,
      misi: misi ?? info.misi,
      latar_belakang: latar_belakang ?? info.latar_belakang,
      admin_id: adminId,
    };

    return this.informasiRepository.updateByIdInformasiRestoran(info.id, dataToUpdate);
  }
}
