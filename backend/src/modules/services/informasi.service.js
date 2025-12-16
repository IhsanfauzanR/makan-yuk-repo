// Business Logic Layer - OOP Version

import informasiRepository from "../repositories/informasi.repository.js";

class InformasiService {
  normalizeImagePath(filePath) {
    if (!filePath) return null;
    const normalized = filePath.replace(/\\/g, "/");
    return normalized.startsWith("/") ? normalized : `/${normalized}`;
  }

  async get() {
    let info = await informasiRepository.findFirst();

    // Single-row pattern: buat default jika belum ada
    if (!info) {
      info = await informasiRepository.createDefault();
    }

    return info;
  }

  async update(payload) {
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

    let info = await informasiRepository.findFirst();
    if (!info) {
      info = await informasiRepository.createDefault();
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

    return informasiRepository.updateById(info.id, dataToUpdate);
  }
}

export default new InformasiService();
