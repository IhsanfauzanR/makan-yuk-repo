import {
  getAllMenu,
  getMenuById,
  createMenuService,
  updateMenuService,
  deleteMenuService,
} from "../services/menu.service.js";

export default class MenuController {
  constructor() {
    this.getAllMenu = this.getAllMenu.bind(this);
    this.getMenuDetail = this.getMenuDetail.bind(this);
    this.addMenu = this.addMenu.bind(this);
    this.editMenu = this.editMenu.bind(this);
    this.deleteMenu = this.deleteMenu.bind(this);
    this.getBestSellerMenu = this.getBestSellerMenu.bind(this);
  }

  async getAllMenu(req, res) {
    try {
      const data = await getAllMenu();
      res.json({ status: true, data });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getMenuDetail(req, res) {
    try {
      const data = await getMenuById(Number(req.params.id));
      res.json({ status: true, data });
    } catch (error) {
      res.status(404).json({
        status: false,
        message: error.message,
      });
    }
  }

  async addMenu(req, res) {
    try {
      const payload = {
        ...req.body,
        admin_id: req.adminId,
        foto: req.file?.filename || null,
      };

      if (payload.is_terfavorit !== undefined) {
        payload.is_terfavorit =
          payload.is_terfavorit === true ||
          payload.is_terfavorit === "true" ||
          payload.is_terfavorit === "1" ||
          payload.is_terfavorit === 1;
      }

      const data = await createMenuService(payload);

      res.status(201).json({
        status: true,
        message: "Menu berhasil dibuat",
        data,
      });
    } catch (error) {
      res.status(400).json({
        status: false,
        message: error.message,
      });
    }
  }

  async editMenu(req, res) {
    try {
      const payload = {
        ...req.body,
        admin_id: req.adminId,
        foto: req.file?.filename || null,
      };

      if (payload.is_terfavorit !== undefined) {
        payload.is_terfavorit =
          payload.is_terfavorit === true ||
          payload.is_terfavorit === "true" ||
          payload.is_terfavorit === "1" ||
          payload.is_terfavorit === 1;
      }

      const updated = await updateMenuService(
        Number(req.params.id),
        payload
      );

      res.json({
        status: true,
        message: "Menu berhasil diperbarui",
        data: updated,
      });
    } catch (error) {
      res.status(400).json({
        status: false,
        message: error.message,
      });
    }
  }

  async deleteMenu(req, res) {
    try {
      await deleteMenuService(Number(req.params.id));

      res.json({
        status: true,
        message: "Menu berhasil dihapus",
      });
    } catch (error) {
      res.status(400).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getBestSellerMenu(req, res) {
    try {
      const data = await getAllMenu({
        where: { is_terfavorit: true },
        include: { media: true },
      });

      res.json({
        status: true,
        data,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}