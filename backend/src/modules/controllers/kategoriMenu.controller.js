// src/modules/controllers/kategoriMenu.controller.js
import KategoriMenuService from "../services/kategoriMenu.service.js";

export default class KategoriMenuController {
  constructor() {
    this.kategoriMenuService = new KategoriMenuService();

    this.getAllKategoriMenu = this.getAllKategoriMenu.bind(this);
    this.getDetailKategoriMenu =
      this.getDetailKategoriMenu.bind(this);
    this.createKategoriMenu =
      this.createKategoriMenu.bind(this);
    this.updateKategoriMenu =
      this.updateKategoriMenu.bind(this);
    this.deleteKategoriMenu =
      this.deleteKategoriMenu.bind(this);
  }

  async getAllKategoriMenu(req, res) {
    const result =
      await this.kategoriMenuService.getAllKategoriMenu();
    res.status(result.code).json({ status: true, data: result.data });
  }

  async getDetailKategoriMenu(req, res) {
    const result =
      await this.kategoriMenuService.getDetailKategoriMenu(
        Number(req.params.id)
      );

    res.status(result.code).json(result);
  }

  async createKategoriMenu(req, res) {
    const result =
      await this.kategoriMenuService.createKategoriMenu(req.body);

    res.status(result.code).json(result);
  }

  async updateKategoriMenu(req, res) {
    const result =
      await this.kategoriMenuService.updateKategoriMenu(
        Number(req.params.id),
        req.body
      );

    res.status(result.code).json(result);
  }

  async deleteKategoriMenu(req, res) {
    const result =
      await this.kategoriMenuService.deleteKategoriMenu(
        Number(req.params.id)
      );

    res.status(result.code).json(result);
  }
}