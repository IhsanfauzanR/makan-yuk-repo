// src/modules/controllers/admin.controller.js
// Controller Layer 

import AdminService from "../services/admin.service.js";

export default class AdminController {
  constructor() {
    this.adminService = new AdminService();

    this.getAllBannerIklan = this.getAllBannerIklan.bind(this);
    this.getByIdBannerIklan = this.getByIdBannerIklan.bind(this);
    this.createBannerIklan = this.createBannerIklan.bind(this);
    this.deleteBannerIklan = this.deleteBannerIklan.bind(this);
    this.loginBannerIklan = this.loginBannerIklan.bind(this);
  }

  async getAllBannerIklan(req, res) {
    try {
      const admin = await this.adminService.getAllBannerIklan();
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

  async getByIdBannerIklan(req, res) {
    try {
      const adminId = parseInt(req.params.adminId);
      const admin = await this.adminService.getByIdBannerIklan(adminId);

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

  async createBannerIklan(req, res) {
    try {
      const admin = await this.adminService.createBannerIklan(req.body);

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

  async deleteBannerIklan(req, res) {
    try {
      const adminId = parseInt(req.params.adminId);
      await this.adminService.deleteByIdBannerIklan(adminId);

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

  async loginBannerIklan(req, res) {
    try {
      const result = await this.adminService.loginBannerIklan(req.body);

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
