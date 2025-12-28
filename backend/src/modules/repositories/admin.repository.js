// src/modules/repositories/admin.repository.js
// Data Access Layer 

import prisma from "../../db/index.js";

export default class AdminRepository {
  async findAllAdmin() {
    return prisma.admin.findMany();
  }

  async findByIdAdmin(adminId) {
    return prisma.admin.findUnique({
      where: { id: adminId },
    });
  }

  async findByEmailAdmin(email) {
    return prisma.admin.findFirst({
      where: { email },
    });
  }

  async createAdmin(adminData) {
    return prisma.admin.create({
      data: {
        nama: adminData.nama,
        email: adminData.email,
        password: adminData.password,
      },
    });
  }

  async updateByIdAdmin(adminId, adminData) {
    return prisma.admin.update({
      where: { id: adminId },
     data: adminData, // ⬅️ JANGAN DIPAKSA FIELD
    });
  }


  async deleteByIdAdmin(adminId) {
    return prisma.admin.delete({
      where: { id: adminId },
    });
  }
}
