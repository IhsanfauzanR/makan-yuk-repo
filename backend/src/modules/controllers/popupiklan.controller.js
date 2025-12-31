// src/modules/controllers/popupiklan.controller.js

import PopupIklanService from "../services/popupiklan.service.js";

export default class PopupIklanController {
  constructor() {
    this.popupIklanService = new PopupIklanService();

    this.getAllPopupIklan = this.getAllPopupIklan.bind(this);
    this.getDetailPopupIklan = this.getDetailPopupIklan.bind(this);
    this.getActivePopupIklan = this.getActivePopupIklan.bind(this);
    this.createPopupIklan = this.createPopupIklan.bind(this);
    this.updatePopupIklan = this.updatePopupIklan.bind(this);
    this.deletePopupIklan = this.deletePopupIklan.bind(this);
  }

  // =========================
  // GET ALL (ADMIN)
  // =========================
  async getAllPopupIklan(req, res) {
    const result = await this.popupIklanService.getAllPopupIklan();
    res.status(result.code).json(result);
  }

  // =========================
  // GET DETAIL (ADMIN)
  // =========================
  async getDetailPopupIklan(req, res) {
    const result = await this.popupIklanService.getDetailPopupIklan(
      Number(req.params.popupId)
    );
    res.status(result.code).json(result);
  }

  // =========================
  // GET ACTIVE (PUBLIC)
  // =========================
  async getActivePopupIklan(req, res) {
    const result = await this.popupIklanService.getActivePopupIklan();
    res.status(result.code).json(result);
  }

  // =========================
  // CREATE
  // =========================
  async createPopupIklan(req, res) {
    const result = await this.popupIklanService.createPopupIklan({
      ...req.body,
      file: req.file,
      adminId: req.adminId,
    });

    res.status(result.code).json(result);
  }

  // =========================
  // UPDATE 
  // =========================
    async updatePopupIklan(req, res) {
    const result = await this.popupIklanService.updatePopupIklan(
        Number(req.params.popupId),
        {
        ...req.body,
        file: req.file,
        adminId: req.adminId,
        }
    );

    res.status(result.code).json(result);
    }

  // =========================
  // DELETE
  // =========================
  async deletePopupIklan(req, res) {
    const result = await this.popupIklanService.deletePopupIklan(
      Number(req.params.popupId)
    );

    res.status(result.code).json(result);
  }
}
