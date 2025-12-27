// src/modules/repositories/informasi.repository.js
// Data Access Layer - OOP (Class-based)

import prisma from "../../db/index.js";

export default class InformasiRepository {
  async findFirstBannerIklan() {
    return prisma.informasi_restoran.findFirst();
  }

  async createDefaultBannerIklan() {
    return prisma.informasi_restoran.create({
      data: {
        logo: null,
        fav_icon: null,
        jam_buka: "",
        visi: "",
        misi: "",
        latar_belakang: null,
        admin_id: null,
      },
    });
  }

  async updateByIdBannerIklan(id, data) {
    return prisma.informasi_restoran.update({
      where: { id },
      data,
    });
  }
}
