// Data Access Layer - OOP Version

import prisma from "../../db/index.js";

class BannerRepository {
  async findAll() {
    return prisma.banner.findMany({
      orderBy: { created_at: "desc" },
    });
  }

  async findById(bannerId) {
    return prisma.banner.findUnique({
      where: { id: bannerId },
    });
  }

  async findActive() {
    return prisma.banner.findMany({
      where: { isAktif: true },
      orderBy: { created_at: "desc" },
    });
  }

  async create(bannerData) {
    return prisma.banner.create({
      data: {
        judul: bannerData.judul,
        gambar: bannerData.gambar,
        tautan: bannerData.tautan ?? null,
        isAktif: bannerData.isAktif ?? false,
        admin_id: bannerData.adminId ?? null,
      },
    });
  }

  async updateById(bannerId, bannerData) {
    return prisma.banner.update({
      where: { id: bannerId },
      data: {
        judul: bannerData.judul,
        gambar: bannerData.gambar,
        tautan: bannerData.tautan,
        isAktif: bannerData.isAktif,
        admin_id: bannerData.adminId ?? undefined,
      },
    });
  }

  async deleteById(bannerId) {
    return prisma.banner.delete({
      where: { id: bannerId },
    });
  }
}

export default new BannerRepository();
