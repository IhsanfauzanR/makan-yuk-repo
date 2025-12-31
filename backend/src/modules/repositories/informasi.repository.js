// src/modules/repositories/informasi.repository.js
// Data Access Layer - OOP (Class-based)

import prisma from "../../db/index.js";

export default class InformasiRepository {
  async findFirstInformasiRestoran() {
    return prisma.informasi_restoran.findFirst();
  }

  async createDefaultInformasiRestoran() {
    return prisma.informasi_restoran.create({
      data: {
        logo: null,
        fav_icon: null,
        jam_buka: "",
        visi: "",
        misi: "",
        latar_belakang: "",
        admin_id: null,
      },
    });
  }

  async updateByIdInformasiRestoran(id, data) {
    return prisma.informasi_restoran.update({
      where: { id },
      data,
    });
  }
}
