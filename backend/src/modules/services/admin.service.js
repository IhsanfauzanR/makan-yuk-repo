// src/modules/services/admin.service.js
// Business Logic Layer 

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import AdminRepository from "../repositories/admin.repository.js";

export default class AdminService {
  constructor() {
    this.adminRepository = new AdminRepository();
  }

  async getAllAdmin() {
    return this.adminRepository.findAllAdmin();
  }

  async getByIdAdmin(adminId) {
    const admin = await this.adminRepository.findByIdAdmin(adminId);
    if (!admin) {
      throw new Error("id nya nggak ada bro!");
    }
    return admin;
  }

  async createAdmin(adminData) {
    if (!adminData.nama || !adminData.email || !adminData.password) {
      throw new Error("Data yang dimasukkan tidak lengkap!");
    }

    if (String(adminData.password).length < 4) {
      throw new Error("password minimal 4 karakter brow!");
    }

    const existing = await this.adminRepository.findByEmailAdmin(adminData.email);
    if (existing) {
      throw new Error("Email sudah digunakan!");
    }

    const hashedPassword = await bcrypt.hash(
      String(adminData.password),
      10
    );

    return this.adminRepository.createAdmin({
      ...adminData,
      password: hashedPassword,
    });
  }

  async updateAdmin(adminId, payload) {
  const data = {};

  if (payload.nama) data.nama = payload.nama;
  if (payload.email) data.email = payload.email;

  if (payload.newPassword) {
    if (payload.newPassword.length < 4) {
      throw new Error("Password minimal 4 karakter");
    }

    data.password = await bcrypt.hash(
      String(payload.newPassword),
      10
    );
  }

  return this.adminRepository.updateByIdAdmin(adminId, data);
}


  async deleteByIdAdmin(adminId) {
    await this.getByIdAdmin(adminId);
    return this.adminRepository.deleteByIdAdmin(adminId);
  }

  async loginAdmin({ email, password }) {
    if (!email || !password) {
      throw new Error("Email dan password wajib diisi");
    }

    const admin = await this.adminRepository.findByEmailAdmin(email);
    if (!admin) {
      throw new Error("Email atau password salah");
    }

    const match = await bcrypt.compare(
      String(password),
      admin.password
    );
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
  }
}
