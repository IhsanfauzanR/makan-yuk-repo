import express from "express";
import {
  getInformasiController,
  updateInformasiController,
} from "../controllers/informasi.controller.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import uploadInformasi from "../../middleware/uploadInformasi.middleware.js";

const router = express.Router();

// Semua route admin wajib login
router.use(authAdmin);

// GET /admin/informasi
router.get("/", getInformasiController);

// PATCH /admin/informasi  (update informasi + file upload)
router.patch("/", uploadInformasi, updateInformasiController);

export default router;
