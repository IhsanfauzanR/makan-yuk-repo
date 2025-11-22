// src/modules/routes/kategori.route.js

import express from "express";
import {
  getKategori,
  getKategoriDetail,
  addKategori,
  editKategori,
  deleteKategori,
} from "../controllers/kategori.controller.js";

const router = express.Router();

// GET semua kategori
router.get("/", getKategori);

// GET detail kategori
router.get("/:id", getKategoriDetail);

// CREATE kategori
router.post("/", addKategori);

// UPDATE kategori
router.put("/:id", editKategori);

// DELETE kategori
router.delete("/:id", deleteKategori);

export default router;
