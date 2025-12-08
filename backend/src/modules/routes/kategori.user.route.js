// src/modules/routes/menu.user.route.js

import express from "express";
import { getKategori, getKategoriDetail } from "../controllers/kategori.controller.js";

const router = express.Router();

router.get("/", getKategori);
router.get("/:id", getKategoriDetail);

export default router;