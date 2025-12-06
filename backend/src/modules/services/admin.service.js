//  src/modules/services/admin.service.js
// Folder ini khusus buat ngatur bussines logic/validasi

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import {
  deleteAdmin,
  findAdminById,
  findAllAdmin,
  findAdminByEmail,
  insertAdmin,
} from "../repositories/admin.repository.js";

const getAllAdminService = async () => {
  const admin = await findAllAdmin();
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

  if (String(adminData.password).length < 4) {
    throw new Error("password minimal 4 karakter brow!");
  }

  const existing = await findAdminByEmail(adminData.email);
  if (existing) {
    throw new Error("Email sudah digunakan!");
  }

  // hash password sebelum disimpan
  const hashedPassword = await bcrypt.hash(String(adminData.password), 10);

  const admin = await insertAdmin({
    ...adminData,
    password: hashedPassword,
  });

  return admin;
};

const deleteAdminByIdService = async (adminId) => {
  await getAdminByIdService(adminId);
  await deleteAdmin(adminId);
};

const loginAdminService = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email dan password wajib diisi");
  }

  const admin = await findAdminByEmail(email);
  if (!admin) {
    throw new Error("Email atau password salah");
  }

  const match = await bcrypt.compare(String(password), admin.password);
  if (!match) {
    throw new Error("Email atau password salah");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET belum diset di .env");
  }

  const token = jwt.sign(
    {
      id: admin.id,
      email: admin.email,
    },
    secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    }
  );

  return {
    token,
    admin: {
      id: admin.id,
      nama: admin.nama,
      email: admin.email,
    },
  };
};

export {
  getAllAdminService,
  getAdminByIdService,
  createAdminService,
  deleteAdminByIdService,
  loginAdminService,
};