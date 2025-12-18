//  src/modules/services/menu.service.js
import MenuRepository from "../repositories/menu.repository.js";

export default class MenuService {
  constructor() {
    this.menuRepository = new MenuRepository();
  }

  async getAll() {
    const data = await this.menuRepository.findAll();
    return { status: true, code: 200, data };
  }

  async getDetail(id) {
    const menu = await this.menuRepository.findById(id);

    if (!menu) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }

    return { status: true, code: 200, data: menu };
  }

  async create(payload) {
    const data = await this.menuRepository.create(payload);
    return { status: true, code: 201, data };
  }

  async update(id, payload) {
    const exist = await this.menuRepository.findById(id);

    if (!exist) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }

    const data = await this.menuRepository.update(id, payload);
    return { status: true, code: 200, data };
  }

  async delete(id) {
    const exist = await this.menuRepository.findById(id);

    if (!exist) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }

    await this.menuRepository.delete(id);
    return {
      status: true,
      code: 200,
      message: "Menu berhasil dihapus",
    };
  }
}