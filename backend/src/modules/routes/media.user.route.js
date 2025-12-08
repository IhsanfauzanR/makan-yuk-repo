// src/modules/routes/media.user.route.js
import express from "express";
import {
  getMedia,
  getMediaDetail,
  getMediaByMenu
} from "../controllers/media.controller.js";

const router = express.Router();

router.get("/", getMedia);
router.get("/:id", getMediaDetail);
router.get("/menu/:menuId", getMediaByMenu);

export default router;