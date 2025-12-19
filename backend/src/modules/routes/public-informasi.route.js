import express from "express";
import { getInformasiController } from "../controllers/informasi.controller.js";

const router = express.Router();

// GET /informasi
router.get("/", getInformasiController);

export default router;
