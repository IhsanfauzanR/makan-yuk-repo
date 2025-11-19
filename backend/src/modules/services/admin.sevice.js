// Folder ini khusus buat ngatur bussines logic/validasi

import {
  deleteAdmin,
  findAdminById,
  findAllAdmin,
  insertAdmin,
} from "../repositories/admin.repository.js";

const getAllAdminService = async () => {
  const admin = findAllAdmin();

  return admin;
};

const getAdminByIdService = async (adminId) => {
  const admin = await findAdminById(adminId);

  if (!admin) {
    throw new Error("id nya nggak ada bro!");
  }
  return admin;
};

const createAdminService = async (adminData) => {
  if (!adminData.nama || !adminData.email || !adminData.password) {
    throw new Error("Data yang dimasukkan tidak lengkap!");
  }

  if (String(adminData.password).length != 4) {
    throw new Error("password minimal 4 karakter brow!");
  }

  const admin = await insertAdmin(adminData);

  return admin;
};

const deleteAdminByIdService = async (adminId) => {
  await getAdminByIdService(adminId);
  await deleteAdmin(adminId);
};

export {
  getAllAdminService,
  getAdminByIdService,
  createAdminService,
  deleteAdminByIdService,
};
