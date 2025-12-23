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
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getMenuDetail = async (req, res) => {
  try {
    const data = await getMenuById(Number(req.params.id));
    res.json({ status: true, data });
  } catch (error) {
    res.status(404).json({
      status: false,
      message: error.message,
    });
  }
};

const addMenu = async (req, res) => {
  try {
    const adminId = req.adminId;

    const payload = {
      ...req.body,
      admin_id: adminId,
      foto: req.file?.filename || null,
    };

    if (payload.is_terfavorit !== undefined) {
      payload.is_terfavorit =
        payload.is_terfavorit === true ||
        payload.is_terfavorit === "true" ||
        payload.is_terfavorit === "1" ||
        payload.is_terfavorit === 1;
    }

    const data = await createMenuService(payload);

    res.status(201).json({
      status: true,
      message: "Menu berhasil dibuat",
      data,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const editMenu = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      admin_id: req.adminId,
      foto: req.file?.filename || null,
    };

    if (payload.is_terfavorit !== undefined) {
      payload.is_terfavorit =
        payload.is_terfavorit === true ||
        payload.is_terfavorit === "true" ||
        payload.is_terfavorit === "1" ||
        payload.is_terfavorit === 1;
    }

    const updated = await updateMenuService(
      Number(req.params.id),
      payload
    );

    res.json({
      status: true,
      message: "Menu berhasil diperbarui",
      data: updated,
    });
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message,
    });
  }
};

const deleteMenu = async (req, res) => {
  try {
    await deleteMenuService(Number(req.params.id));

    res.json({
      status: true,
      message: "Menu berhasil dihapus",
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const getBestSellerMenu = async (req, res) => {
  try {
    const data = await getAllMenu({
      where: { is_terfavorit: true },
      include: { media: true },
    });

    res.json({
      status: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

export {
  getMenu,
  getMenuDetail,
  addMenu,
  editMenu,
  deleteMenu,
  getBestSellerMenu,
};
