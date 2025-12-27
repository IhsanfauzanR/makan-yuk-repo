// src/modules/routes/menu.user.route.js

import express from "express";
import KategoriController from "../controllers/kategori.controller.js";

const router = express.Router();
const kategoriController = new KategoriController();

router.get("/", kategoriController.getAll);
router.get("/:id", kategoriController.getDetail);

export default router;