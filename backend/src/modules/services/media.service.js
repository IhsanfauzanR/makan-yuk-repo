// src/modules/services/media.service.js

import MediaRepository from "../repositories/media.repository.js";

const mediaRepository = new MediaRepository();

export default class MediaService {
  async getAll() {
    const data = await mediaRepository.findAll();
    return { status: true, code: 200, data };
  }

  async getDetail(id) {
    const media = await mediaRepository.findById(id);

    if (!media) {
      return { status: false, code: 404, message: "Media tidak ditemukan" };
    }

    return { status: true, code: 200, data: media };
  }

  async getByMenu(menuId) {
    const data = await mediaRepository.findByMenuId(menuId);
    return { status: true, code: 200, data };
  }

  async create(payload) {
    if (!payload.menu_id) {
      return { status: false, code: 400, message: "menu_id wajib diisi" };
    }

    if (!payload.url) {
      return { status: false, code: 400, message: "url wajib diisi" };
    }

    const data = await mediaRepository.create({
      menu_id: Number(payload.menu_id),
      url: payload.url,
      tipe: payload.tipe ?? "gambar",
    });

    return { status: true, code: 201, data };
  }

  async update(id, payload) {
    const exist = await mediaRepository.findById(id);

    if (!exist) {
      return { status: false, code: 404, message: "Media tidak ditemukan" };
    }

    const data = await mediaRepository.update(id, {
      menu_id: payload.menu_id ?? exist.menu_id,
      url: payload.url ?? exist.url,
      tipe: payload.tipe ?? exist.tipe,
    });

    return { status: true, code: 200, data };
  }

  async delete(id) {
    const exist = await mediaRepository.findById(id);

    if (!exist) {
      return { status: false, code: 404, message: "Media tidak ditemukan" };
    }

    await mediaRepository.delete(id);

    return { status: true, code: 200, message: "Media berhasil dihapus" };
  }
}