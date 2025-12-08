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

const router = express.Router();

router.get("/", getAllAdminController);
router.post("/", createAdminController);

// login
router.post("/login", loginAdminController);

// dynamic routes
router.get("/:adminId", getAdminByIdController);
router.delete("/:adminId", deleteAdminByIdController);

export default router;
