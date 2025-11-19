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

export { findAllAdmin, findAdminById };
