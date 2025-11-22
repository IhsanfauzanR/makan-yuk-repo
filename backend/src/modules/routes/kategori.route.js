// src/modules/routes/kategori.route.js

import express from "express";
import express from "multer";

import {
  getKategori,
  getKategoriDetail,
  addKategori,
  editKategori,
  deleteKategori,
} from "../controllers/kategori.controller.js";
import multer from "multer";

const router = express.Router();
const upload = multer();

// GET semua kategori
router.get("/", getKategori);

// GET detail kategori
router.get("/:id", getKategoriDetail);

// CREATE kategori
router.post("/", upload.none(), addKategori);

// UPDATE kategori
router.put("/:id", upload.none(), editKategori);

// DELETE kategori
router.delete("/:id", deleteKategori);

export default router;
