import express from "express";
import { getActiveBannerController } from "../controllers/banner.controller.js";

const router = express.Router();

// GET /banner/aktif
router.get("/aktif", getActiveBannerController);

export default router;
