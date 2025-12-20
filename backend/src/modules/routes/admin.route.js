// src/modules/routes/admin.route.js
// folder ini khusus buat ngatur routingan

import express from "express";
import {
  createAdminController,
  deleteAdminByIdController,
  getAdminByIdController,
  getAllAdminController,
  loginAdminController,
} from "../controllers/admin.controller.js";

import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();

router.get("/", authAdmin, getAllAdminController);
router.post("/", createAdminController);

// login
router.post("/login", loginAdminController);

// dynamic routes
router.get("/:adminId", authAdmin, getAdminByIdController);
router.delete("/:adminId", authAdmin, deleteAdminByIdController);

export default router;
