// src/modules/routes/popupiklan.route.js

import express from "express";
import PopupIklanController from "../controllers/popupiklan.controller.js";
import uploadPopupIklan from "../../../middleware/uploadPopupIklan.middleware.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();
const popupIklanController = new PopupIklanController();

// semua route popup iklan admin wajib login
router.use(authAdmin);

// GET /admin/popupiklan
router.get("/", popupIklanController.getAllPopupIklan);

// GET /admin/popupiklan/:popupId
router.get("/:popupId", popupIklanController.getDetailPopupIklan);

// POST /admin/popupiklan
router.post(
  "/",
  uploadPopupIklan.single("gambar"),
  popupIklanController.createPopupIklan
);

// PATCH /admin/popupiklan/:popupId
router.patch(
  "/:popupId",
  uploadPopupIklan.single("gambar"),
  popupIklanController.updatePopupIklan
);

// DELETE /admin/popupiklan/:popupId
router.delete(
  "/:popupId",
  popupIklanController.deletePopupIklan
);

export default router;
