// src/modules/repositories/admin.repository.js
// Folder ini khusus buat ngatur query database

import prisma from "../../db/index.js";

class AdminRepository {
  async findAll() {
    return prisma.admin.findMany();
  }

  async findById(adminId) {
    return prisma.admin.findUnique({
      where: { id: adminId },
    });
  }

  async findByEmail(email) {
    return prisma.admin.findFirst({
      where: { email },
    });
  }

  async create(adminData) {
    return prisma.admin.create({
      data: {
        nama: adminData.nama,
        email: adminData.email,
        password: adminData.password,
      },
    });
  }

  async updateById(adminId, adminData) {
    return prisma.admin.update({
      where: { id: adminId },
      data: {
        nama: adminData.nama,
        email: adminData.email,
        password: adminData.password,
      },
    });
  }

  async deleteById(adminId) {
    return prisma.admin.delete({
      where: { id: adminId },
    });
  }
}

// export INSTANCE
export default new AdminRepository();
