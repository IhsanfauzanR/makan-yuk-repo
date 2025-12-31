// src/modules/routes/public-popupiklan.route.js

import express from "express";
import PopupIklanController from "../controllers/popupiklan.controller.js";

const router = express.Router();
const popupIklanController = new PopupIklanController();

// GET /popupiklan/aktif
router.get("/aktif", popupIklanController.getActivePopupIklan);

export default router;
