// src/modules/repositories/admin.repository.js
// Data Access Layer 

import prisma from "../../db/index.js";

export default class AdminRepository {
  async findAllBannerIklan() {
    return prisma.admin.findMany();
  }

  async findByIdBannerIklan(adminId) {
    return prisma.admin.findUnique({
      where: { id: adminId },
    });
  }

  async findByEmailBannerIklan(email) {
    return prisma.admin.findFirst({
      where: { email },
    });
  }

  async createBannerIklan(adminData) {
    return prisma.admin.create({
      data: {
        nama: adminData.nama,
        email: adminData.email,
        password: adminData.password,
      },
    });
  }

  async updateByIdBannerIklan(adminId, adminData) {
    return prisma.admin.update({
      where: { id: adminId },
      data: {
        nama: adminData.nama,
        email: adminData.email,
        password: adminData.password,
      },
    });
  }

  async deleteByIdBannerIklan(adminId) {
    return prisma.admin.delete({
      where: { id: adminId },
    });
  }
}
