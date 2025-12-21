// Folder ini khusus buat handle HTTP request & response (Controller Layer)

import adminService from "../services/admin.service.js";

// GET /admin
const getAllAdminController = async (req, res) => {
  try {
    const admin = await adminService.getAll();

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

// GET /admin/:adminId
const getAdminByIdController = async (req, res) => {
  try {
    const adminId = parseInt(req.params.adminId);
    const admin = await adminService.getById(adminId);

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

// POST /admin
const createAdminController = async (req, res) => {
  try {
    const adminData = req.body;
    const admin = await adminService.create(adminData);

    res.status(201).json({
      success: true,
      code: 201,
      message: "Create data success",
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

// DELETE /admin/:adminId
const deleteAdminByIdController = async (req, res) => {
  try {
    const adminId = parseInt(req.params.adminId);
    await adminService.deleteById(adminId);

    res.status(200).json({
      success: true,
      code: 200,
      message: "Data berhasil dihapus",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      code: 404,
      error: error.message,
    });
  }
};

// POST /admin/login
const loginAdminController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await adminService.login({ email, password });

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