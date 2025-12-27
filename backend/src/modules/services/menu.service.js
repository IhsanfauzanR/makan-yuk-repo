import MenuRepository from "../repositories/menu.repository.js";

export default class MenuService {
  constructor() {
    this.menuRepository = new MenuRepository();
  }

  async getAllMenu(options = {}) {
    const data = await this.menuRepository.findAllMenu(options);
    return { status: true, code: 200, data };
  }

  async getDetailMenu(id) {
    const menu = await this.menuRepository.findByIdMenu(id);
    if (!menu) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }
    return { status: true, code: 200, data: menu };
  }

  async createMenu(payload) {
    const data = await this.menuRepository.createMenu(payload);
    return { status: true, code: 201, data };
  }

  async updateMenu(id, payload) {
    const exist = await this.menuRepository.findByIdMenu(id);
    if (!exist) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }

    const data = await this.menuRepository.updateMenu(id, payload);
    return { status: true, code: 200, data };
  }

  async deleteMenu(id) {
    const exist = await this.menuRepository.findByIdMenu(id);
    if (!exist) {
      return {
        status: false,
        code: 404,
        message: "Menu tidak ditemukan",
      };
    }

    await this.menuRepository.deleteMenu(id);
    return {
      status: true,
      code: 200,
      message: "Menu berhasil dihapus",
    };
  }
}