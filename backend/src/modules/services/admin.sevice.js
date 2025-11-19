// Folder ini khusus buat ngatur bussines logic/validasi

import {
  findAdminById,
  findAllAdmin,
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

export { getAllAdminService, getAdminByIdService };
