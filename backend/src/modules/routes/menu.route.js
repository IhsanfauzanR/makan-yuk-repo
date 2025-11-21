// src/modules/routes/menu.route.js

import express from "express";
import uploadMenu from "../../middleware/uploadMenu.middleware.js";
import {
  getMenu,
  getMenuDetail,
  addMenu,
  editMenu,
  deleteMenu,
} from "../controllers/menu.controller.js";

const router = express.Router();

// GET ALL & DETAIL
router.get("/", getMenu);
router.get("/:id", getMenuDetail);

// CREATE MENU (dengan foto opsional)
router.post("/", uploadMenu.single("foto"), addMenu);

// UPDATE MENU (bisa tanpa foto atau dengan foto)
router.put("/:id", uploadMenu.single("foto"), editMenu);

// DELETE MENU
router.delete("/:id", deleteMenu);

export default router;
