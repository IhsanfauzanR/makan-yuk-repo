// src/modules/controllers/menu.controller.js

import {
  getAllMenu,
  getMenuById,
  createMenuService,
  updateMenuService,
  deleteMenuService,
} from "../services/menu.service.js";

const getMenu = async (req, res) => {
  try {
    const data = await getAllMenu();
    res.json({ status: true, data });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const getMenuDetail = async (req, res) => {
  try {
    const data = await getMenuById(Number(req.params.id));
    res.json({ status: true, data });
  } catch (error) {
    res.status(404).json({ status: false, message: "Menu tidak ditemukan" });
  }
};

const addMenu = async (req, res) => {
  try {
    const filename = req.file?.filename;

    const data = await createMenuService({
      ...req.body,
      foto: filename,
    });

    res.status(201).json({ status: true, data });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

const editMenu = async (req, res) => {
  try {
    const filePath = req.file ? req.file.filename : null;

    const data = await updateMenuService(Number(req.params.id), {
      ...req.body,
      foto: filePath,
    });

    res.json({ status: true, data });
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return res.status(404).json({ status: false, message: error.message });
    }
    res.status(400).json({ status: false, message: error.message });
  }
};

const deleteMenu = async (req, res) => {
  try {
    await deleteMenuService(Number(req.params.id));
    res.json({ status: true, message: "Menu berhasil dihapus" });
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return res.status(404).json({ status: false, message: error.message });
    }
    res.status(400).json({ status: false, message: error.message });
  }
};

export { getMenu, getMenuDetail, addMenu, editMenu, deleteMenu };
