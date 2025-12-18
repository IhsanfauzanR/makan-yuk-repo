// src/modules/controllers/media.controller.js

import MediaService from "../services/media.service.js";

const mediaService = new MediaService();

export default class MediaController {
  async getAll(req, res) {
    const result = await mediaService.getAll();
    res.status(result.code).json(result);
  }

  async getDetail(req, res) {
    const result = await mediaService.getDetail(Number(req.params.id));
    res.status(result.code).json(result);
  }

  async getByMenu(req, res) {
    const result = await mediaService.getByMenu(Number(req.params.menuId));
    res.status(result.code).json(result);
  }

  async create(req, res) {
    const result = await mediaService.create(req.body);
    res.status(result.code).json(result);
  }

  async update(req, res) {
    const result = await mediaService.update(Number(req.params.id), req.body);
    res.status(result.code).json(result);
  }

  async delete(req, res) {
    const result = await mediaService.delete(Number(req.params.id));
    res.status(result.code).json(result);
  }
}
