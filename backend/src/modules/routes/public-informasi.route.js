// src/modules/routes/public-informasi.route.js

import express from "express";
import InformasiController from "../controllers/informasi.controller.js";

const router = express.Router();
const informasiController = new InformasiController();

// GET /informasi
router.get("/", informasiController.getInformasiRestoran);

export default router;
