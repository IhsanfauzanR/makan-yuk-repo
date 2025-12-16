// Data Access Layer - OOP Version

import prisma from "../../db/index.js";

class InformasiRepository {
  async findFirst() {
    return prisma.informasi_restoran.findFirst();
  }

  async createDefault() {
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

  async updateById(id, data) {
    return prisma.informasi_restoran.update({
      where: { id },
      data,
    });
  }
}

export default new InformasiRepository();
