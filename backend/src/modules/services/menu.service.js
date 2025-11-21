// src/modules/services/menu.service.js

import {
  findAllMenu,
  findMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../repositories/menu.repository.js";

const getAllMenu = async () => {
  const menu = await findAllMenu();
  return menu;
};

const getMenuById = async (menuId) => {
  const menu = await findMenuById(menuId);
  if (!menu) throw new Error("Menu tidak ditemukan");
  return menu;
};

const createMenuService = async (menuData) => {
  const menu = await createMenu(menuData);
  return menu;
};

const updateMenuService = async (menuId, menuData) => {
  const existing = await findMenuById(menuId);
  if (!existing) {
    const err = new Error("Menu tidak ditemukan");
    err.code = "NOT_FOUND";
    throw err;
  }

  return await updateMenu(menuId, menuData);
};

const deleteMenuService = async (menuId) => {
  const existing = await findMenuById(menuId);
  if (!existing) {
    const err = new Error("Menu tidak ditemukan");
    err.code = "NOT_FOUND";
    throw err;
  }

  return await deleteMenu(menuId);
};

export {
  getAllMenu,
  getMenuById,
  createMenuService,
  updateMenuService,
  deleteMenuService,
};
