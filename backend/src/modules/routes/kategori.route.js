// src/modules/routes/kategori.route.js
import express from "express";
import multer from "multer";

import {
  getKategori,
  getKategoriDetail,
  addKategori,
  editKategori,
  deleteKategori,
} from "../controllers/kategori.controller.js";

const router = express.Router();
const upload = multer(); 

// GET
router.get("/", getKategori);

// GET
router.get("/:id", getKategoriDetail);

// CREATE
router.post("/", upload.none(), addKategori);

// UPDATE
router.put("/:id", upload.none(), editKategori);

// DELETE kategori
router.delete("/:id", deleteKategori);

export default router;
