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
  }
  return await updateMenu(id, data);
};

const deleteMenuService = async (id) => {
  const exist = await findMenuById(id);
  if (!exist) {
    const err = new Error("Menu tidak ditemukan");
    err.code = "NOT_FOUND";
    throw err;
  }
  return await deleteMenu(id);
};

export {
  getAllMenu,
  getMenuById,
  createMenuService,
  updateMenuService,
  deleteMenuService,
};
