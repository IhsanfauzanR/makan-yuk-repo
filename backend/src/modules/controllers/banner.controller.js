// src/modules/controllers/banner.controller.js

import BannerService from "../services/banner.service.js";

export default class BannerController {
  constructor() {
    this.bannerService = new BannerService();

    this.getAllBannerIklan = this.getAllBannerIklan.bind(this);
    this.getDetailBannerIklan = this.getDetailBannerIklan.bind(this);
    this.getActiveBannerIklan = this.getActiveBannerIklan.bind(this);
    this.createBannerIklan = this.createBannerIklan.bind(this);
    this.updateBannerIklan = this.updateBannerIklan.bind(this);
    this.deleteBannerIklan = this.deleteBannerIklan.bind(this);
  }

  async getAllBannerIklan(req, res) {
    const result = await this.bannerService.getAllBannerIklan();
    res.status(result.code).json(result);
  }

  async getDetailBannerIklan(req, res) {
    const result = await this.bannerService.getDetailBannerIklan(
      Number(req.params.bannerId)
    );
    res.status(result.code).json(result);
  }

  async getActiveBannerIklan(req, res) {
    const result = await this.bannerService.getActiveBannerIklan();
    res.status(result.code).json(result);
  }

  async createBannerIklan(req, res) {
    const result = await this.bannerService.createBannerIklan({
      ...req.body,
      file: req.file,
      adminId: req.adminId,
    });
    res.status(result.code).json(result);
  }

  async updateBannerIklan(req, res) {
    const result = await this.bannerService.updateBannerIklan(
      Number(req.params.bannerId),
      {
        ...req.body,
        file: req.file,
        adminId: req.adminId,
      }
    );
    res.status(result.code).json(result);
  }

  async deleteBannerIklan(req, res) {
    const result = await this.bannerService.deleteBannerIklan(
      Number(req.params.bannerId)
    );
    res.status(result.code).json(result);
  }
}
