// src/modules/routes/kategori.user.route.js

import express from "express";

import {
  getKategori,
  getKategoriDetail,
} from "../controllers/kategori.controller.js";

const router = express.Router();

// GET semua kategori (USER)
router.get("/", getKategori);

// GET detail kategori (USER)
router.get("/:id", getKategoriDetail);

export default router;
