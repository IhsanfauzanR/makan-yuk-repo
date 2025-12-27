// src/modules/routes/kategori.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import multer from "multer";
import KategoriMenuController from "../controllers/kategoriMenu.controller.js";
import KategoriMenuController from "../controllers/kategoriMenu.controller.js";

const router = express.Router();
const upload = multer();
const kategoriMenuController = new KategoriMenuController();

router.use(authAdmin);

router.get("/", kategoriMenuController.getAllKategoriMenu);
router.get("/:id", kategoriMenuController.getDetailKategoriMenu);
router.post("/", upload.none(), kategoriMenuController.createKategoriMenu);
router.put("/:id", upload.none(), kategoriMenuController.updateKategoriMenu);
router.delete("/:id", kategoriMenuController.deleteKategoriMenu);

export default router;