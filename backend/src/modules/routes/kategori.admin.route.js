// src/modules/routes/kategori.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import multer from "multer";
import {
    addKategori,
    editKategori,
    deleteKategori,
    getKategori,
    getKategoriDetail,
} from "../controllers/kategori.controller.js";

const router = express.Router();
const upload = multer();

router.use(authAdmin);

// GET all kategori (ADMIN)
router.get("/", getKategori);

// GET detail kategori (ADMIN)
router.get("/:id", getKategoriDetail);

// CREATE kategori
router.post("/", upload.none(), addKategori);

// UPDATE kategori
router.put("/:id", upload.none(), editKategori);

// DELETE kategori
router.delete("/:id", deleteKategori);

export default router;
