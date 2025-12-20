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

// protect all admin menu routes
router.use(authAdmin);

// GET
router.get("/", getMenu);
router.get("/:id", getMenuDetail);

// CREATE menu (form-data)
router.post("/", uploadMenu.single("foto"), addMenu);

// UPDATE menu (form-data, foto optional)
router.put("/:id", uploadMenu.single("foto"), editMenu);

// DELETE menu
router.delete("/:id", deleteMenu);

export default router;
