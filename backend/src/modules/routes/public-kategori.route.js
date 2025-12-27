// src/modules/routes/menu.user.route.js

import express from "express";
import KategoriMenuController from "../controllers/kategoriMenu.controller.js";

const router = express.Router();
const kategoriController = new KategoriMenuController();

router.get("/", kategoriController.getAllKategoriMenu);
router.get("/:id", kategoriController.getDetailKategoriMenu);

export default router;