// src/modules/controllers/menu.controller.js

import MenuService from "../services/menu.service.js";

export default class MenuController {
  constructor() {
    this.menuService = new MenuService();

    this.getAll = this.getAll.bind(this);
    this.getDetail = this.getDetail.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async getAll(req, res) {
    try {
      const result = await this.menuService.getAll();
      res.status(result.code).json({ status: true, data: result.data });
    } catch (e) {
      res.status(500).json({ status: false, message: e.message });
    }
  }

  async getDetail(req, res) {
    try {
      const result = await this.menuService.getDetail(Number(req.params.id));
      res.status(result.code).json(
        result.status ? { status: true, data: result.data } : result
      );
    } catch (e) {
      res.status(500).json({ status: false, message: e.message });
    }
  }

  async create(req, res) {
    try {
      let payload = {
        ...req.body,
        admin_id: req.adminId,
        foto: req.file?.filename || null,
      };

      if (payload.is_terfavorit !== undefined) {
        payload.is_terfavorit =
          payload.is_terfavorit === "true" || payload.is_terfavorit === true;
      }

      const result = await this.menuService.create(payload);
      res.status(result.code).json({
        status: true,
        message: "Menu berhasil dibuat",
        data: result.data,
      });
    } catch (e) {
      res.status(400).json({ status: false, message: e.message });
    }
  }

  async update(req, res) {
    try {
      let payload = {
        ...req.body,
        admin_id: req.adminId,
        foto: req.file?.filename || null,
      };

      if (payload.is_terfavorit !== undefined) {
        payload.is_terfavorit =
          payload.is_terfavorit === "true" || payload.is_terfavorit === true;
      }

      const result = await this.menuService.update(
        Number(req.params.id),
        payload
      );

      res.status(result.code).json({
        status: true,
        message: "Menu berhasil diperbarui",
        data: result.data,
      });
    } catch (e) {
      res.status(400).json({ status: false, message: e.message });
    }
  }

  async delete(req, res) {
    try {
      const result = await this.menuService.delete(Number(req.params.id));
      res.status(result.code).json(result);
    } catch (e) {
      res.status(400).json({ status: false, message: e.message });
    }
  }
}