// src/modules/routes/kategori.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import multer from "multer";
import KategoriController from "../controllers/kategori.controller.js";

const router = express.Router();
const upload = multer();
const kategoriController = new KategoriController();

router.use(authAdmin);

router.get("/", kategoriController.getAll);
router.get("/:id", kategoriController.getDetail);
router.post("/", upload.none(), kategoriController.create);
router.put("/:id", upload.none(), kategoriController.update);
router.delete("/:id", kategoriController.delete);

export default router;