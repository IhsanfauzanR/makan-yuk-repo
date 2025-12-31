import express from "express";
import BannerController from "../controllers/banner.controller.js";

const router = express.Router();
const bannerController = new BannerController();

// GET /banner/aktif
router.get("/aktif", bannerController.getActiveBannerIklan);

export default router;
