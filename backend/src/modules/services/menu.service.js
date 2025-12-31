<<<<<<< HEAD
<<<<<<< HEAD
//  src/modules/services/menu.service.js
=======
>>>>>>> adjustment
import MenuRepository from "../repositories/menu.repository.js";

export default class MenuService {
  constructor() {
    this.menuRepository = new MenuRepository();
<<<<<<< HEAD
=======
// src/modules/services/menu.service.js
import {
  findAllMenu,
  findMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../repositories/menu.repository.js";


const getAllMenu = async (options = {}) => {
  return await findAllMenu(options);
};

const getMenuById = async (id) => {
  const menu = await findMenuById(id);
  if (!menu) throw new Error("Menu tidak ditemukan");
  return menu;
};

const createMenuService = async (data) => {
  return await createMenu(data);
};

const updateMenuService = async (id, data) => {
  const exist = await findMenuById(id);
  if (!exist) {
    const err = new Error("Menu tidak ditemukan");
    err.code = "NOT_FOUND";
    throw err;
>>>>>>> integrate-fe-be-jihan
=======
>>>>>>> adjustment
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