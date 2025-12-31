<<<<<<< HEAD
//  src/modules/services/menu.service.js
import MenuRepository from "../repositories/menu.repository.js";

export default class MenuService {
  constructor() {
    this.menuRepository = new MenuRepository();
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