// src/modules/routes/menu.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import uploadMenu from "../../middleware/uploadMenu.middleware.js";

import {
  getMenu,
  getMenuDetail,
  addMenu,
  editMenu,
  deleteMenu,
} from "../controllers/menu.controller.js";

const router = express.Router();

// Semua route admin butuh login
router.use(authAdmin);

// GET
router.get("/", getMenu);
router.get("/:id", getMenuDetail);

// CREATE menu (form-data)
router.post("/", uploadMenu.single("foto"), addMenu);

// UPDATE menu (bisa update foto/teks)
router.put("/:id", uploadMenu.single("foto"), editMenu);

// DELETE menu
router.delete("/:id", deleteMenu);

export default router;
