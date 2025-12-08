// src/modules/routes/media.user.route.js
import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";

import {
  getMedia,
  getMediaDetail,
  addMedia,
  editMedia,
  deleteMedia,
} from "../controllers/media.controller.js";

const router = express.Router();

router.use(authAdmin);

// GET
router.get("/", getMedia);
router.get("/:id", getMediaDetail);

// CREATE (no file upload)
router.post("/", addMedia);

// UPDATE
router.put("/:id", editMedia);

// DELETE
router.delete("/:id", deleteMedia);

export default router;