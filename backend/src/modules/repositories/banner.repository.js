// src/modules/repositories/banner.repository.js

import prisma from "../../db/index.js";

export default class BannerRepository {
  async findAllBannerIklan() {
    return prisma.banner.findMany({
      orderBy: { created_at: "desc" },
    });
  }

  async findByIdBannerIklan(id) {
    return prisma.banner.findUnique({
      where: { id: Number(id) },
    });
  }

  async findActiveBannerIklan() {
    return prisma.banner.findMany({
      where: { isAktif: true },
      orderBy: { created_at: "desc" },
    });
  }

  async createBannerIklan(data) {
    return prisma.banner.create({
      data: {
        judul: data.judul,
        gambar: data.gambar,
        tautan: data.tautan ?? null,
        isAktif: data.isAktif ?? false,
        admin_id: data.adminId ?? null,
      },
    });
  }

  async updateBannerIklan(id, data) {
    return prisma.banner.update({
      where: { id: Number(id) },
      data,
    });
  }

  async deleteBannerIklan(id) {
    return prisma.banner.delete({
      where: { id: Number(id) },
    });
  }
}
