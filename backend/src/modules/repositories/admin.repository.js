// src/modules/repositories/admin.repository.js
// Folder ini khusus buat ngatur query database

import prisma from "../../db/index.js";

const findAllAdmin = async () => {
  const admin = await prisma.admin.findMany();

  return admin;
};

const findAdminById = async (adminId) => {
  const admin = await prisma.admin.findUnique({
    where: {
      id: adminId,
    },
  });

  return admin;
};

const findAdminByEmail = async (email) => {
  const admin = await prisma.admin.findFirst({
    where: {
      email,
    },
  });

  return admin;
};

const insertAdmin = async (adminData) => {
  const admin = await prisma.admin.create({
    data: {
      nama: adminData.nama,
      email: adminData.email,
      password: adminData.password,
    },
  });

  return admin;
};

const editAdminById = async (adminId, adminData) => {
  const admin = await prisma.admin.update({
    where: {
      id: adminId,
    },
    data: {
      nama: adminData.nama,
      email: adminData.email,
      password: adminData.password,
    },
  });

  return admin;
};

const deleteAdmin = async (adminId) => {
  await prisma.admin.delete({
    where: {
      id: adminId,
    },
  });
};

export {
  findAllAdmin,
  findAdminById,
  findAdminByEmail,
  insertAdmin,
  deleteAdmin,
  editAdminById,
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/crudKategori
