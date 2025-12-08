// src/modules/controllers/admin.controller.js
// Folder ini khusus buat req & send

import {
  createAdminService,
  deleteAdminByIdService,
  getAdminByIdService,
  getAllAdminService,
  loginAdminService,
} from "../services/admin.service.js";

const getAllAdminController = async (req, res) => {
  try {
    const admin = await getAllAdminService();

    res.status(200).json({
      success: true,
      code: 200,
      message: "Berhasil mendapatkan daftar admin",
      data: admin,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      code: 500,
      error: error.message,
    });
  }
};

const getAdminByIdController = async (req, res) => {
  try {
    const adminId = parseInt(req.params.adminId);
    const admin = await getAdminByIdService(adminId);

    res.status(200).json({
      success: true,
      code: 200,
      message: "Berhasil mendapatkan data admin",
      data: admin,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      code: 404,
      error: error.message,
    });
  }
};

const createAdminController = async (req, res) => {
  try {
    const adminData = req.body;
    const admin = await createAdminService(adminData);

    res.status(201).json({
      success: true,
      code: 201,
      message: "create data succes brow!",
      data: admin,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      code: 400,
      error: error.message,
    });
  }
};

const deleteAdminByIdController = async (req, res) => {
  try {
    const adminId = parseInt(req.params.adminId);
    await deleteAdminByIdService(adminId);

    res.status(200).json({
      success: true,
      code: 200,
      message: "data berhasil dihapus brow!",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      code: 404,
      error: error.message,
    });
  }
};

const loginAdminController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginAdminService({ email, password });

    res.status(200).json({
      success: true,
      code: 200,
      message: "Login berhasil",
      data: result,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      code: 401,
      error: error.message,
    });
  }
};

export {
  getAllAdminController,
  getAdminByIdController,
  createAdminController,
  deleteAdminByIdController,
  loginAdminController,

};