// Folder ini khusus buat ngatur bussines logic/validasi

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import adminRepository from "../repositories/admin.repository.js";

class AdminService {
  async getAll() {
    return adminRepository.findAll();
  }

  async getById(adminId) {
    const admin = await adminRepository.findById(adminId);
    if (!admin) {
      throw new Error("id nya nggak ada bro!");
    }
    return admin;
  }

  async create(adminData) {
    if (!adminData.nama || !adminData.email || !adminData.password) {
      throw new Error("Data yang dimasukkan tidak lengkap!");
    }

    if (String(adminData.password).length < 4) {
      throw new Error("password minimal 4 karakter brow!");
    }

    const existing = await adminRepository.findByEmail(adminData.email);
    if (existing) {
      throw new Error("Email sudah digunakan!");
    }

    const hashedPassword = await bcrypt.hash(
      String(adminData.password),
      10
    );

    return adminRepository.create({
      ...adminData,
      password: hashedPassword,
    });
  }

  async deleteById(adminId) {
    await this.getById(adminId);
    return adminRepository.deleteById(adminId);
  }

  async login({ email, password }) {
    if (!email || !password) {
      throw new Error("Email dan password wajib diisi");
    }

    const admin = await adminRepository.findByEmail(email);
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

// export INSTANCE
export default new AdminService();