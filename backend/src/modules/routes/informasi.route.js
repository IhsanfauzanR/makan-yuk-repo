// src/modules/routes/informasi.route.js

import express from "express";
import InformasiController from "../controllers/informasi.controller.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import uploadInformasi from "../../middleware/uploadInformasi.middleware.js";

const router = express.Router();
const informasiController = new InformasiController();

// semua route admin wajib login
router.use(authAdmin);

// GET /admin/informasi
router.get("/", informasiController.getInformasiRestoran);

// PATCH /admin/informasi
router.patch("/", uploadInformasi, informasiController.updateInformasiRestoran);

export default router;
