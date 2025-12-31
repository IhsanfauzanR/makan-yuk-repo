// src/modules/controllers/admin.controller.js
// Controller Layer 

import AdminService from "../services/admin.service.js";

export default class AdminController {
  constructor() {
    this.adminService = new AdminService();

    this.getAllAdmin = this.getAllAdmin.bind(this);
    this.getByIdAdmin = this.getByIdAdmin.bind(this);
    this.createAdmin = this.createAdmin.bind(this);
    this.updateAdmin = this.updateAdmin.bind(this);
    this.deleteAdmin = this.deleteAdmin.bind(this);
    this.loginAdmin= this.loginAdmin.bind(this);
  }

  async getAllAdmin(req, res) {
    try {
      const admin = await this.adminService.getAllAdmin();
      res.status(200).json({
        success: true,
        code: 200,
        message: "Berhasil mendapatkan daftar admin",
        data: admin,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        code: 500,
        error: error.message,
      });
    }
  }

  async getByIdAdmin(req, res) {
    try {
      const adminId = parseInt(req.params.adminId);
      const admin = await this.adminService.getByIdAdmin(adminId);

      res.status(200).json({
        success: true,
        code: 200,
        message: "Berhasil mendapatkan data admin",
        data: admin,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        code: 404,
        error: error.message,
      });
    }
  }

  async createAdmin(req, res) {
    try {
      const admin = await this.adminService.createAdmin(req.body);

      res.status(201).json({
        success: true,
        code: 201,
        message: "Create data success",
        data: admin,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        code: 400,
        error: error.message,
      });
    }
  }

  async updateAdmin(req, res) {
  try {
    const adminId = parseInt(req.params.adminId);
    const admin = await this.adminService.updateAdmin(adminId, req.body);

    res.status(200).json({
      success: true,
      code: 200,
      message: "Profil admin berhasil diperbarui",
      data: admin,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      code: 400,
      error: error.message,
    });
  }
}


  async deleteAdmin(req, res) {
    try {
      const adminId = parseInt(req.params.adminId);
      await this.adminService.deleteByIdAdmin(adminId);

      res.status(200).json({
        success: true,
        code: 200,
        message: "Data berhasil dihapus",
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        code: 404,
        error: error.message,
      });
    }
  }

  async loginAdmin(req, res) {
    try {
      const result = await this.adminService.loginAdmin(req.body);

      res.status(200).json({
        success: true,
        code: 200,
        message: "Login berhasil",
        data: result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        code: 401,
        error: error.message,
      });
    }
  }
}
