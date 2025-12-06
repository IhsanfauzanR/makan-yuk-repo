// src/modules/routes/media.admin.route.js

import express from "express";
import uploadMedia from "../../middleware/uploadMedia.middleware.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import {
  getMedia,
  getMediaDetail,
  addMedia,
  editMedia,
  deleteMedia,
} from "../controllers/media.controller.js";

const router = express.Router();

// protect admin media routes
router.use(authAdmin);

// GET all media
router.get("/", getMedia);
router.get("/:id", getMediaDetail);

// CREATE media
router.post("/", uploadMedia.single("file"), addMedia);

// UPDATE media
router.put("/:id", uploadMedia.single("file"), editMedia);

// DELETE media
router.delete("/:id", deleteMedia);

export default router;
