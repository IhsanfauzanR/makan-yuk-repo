import express from "express";
import {
  getAllBannerController,
  getBannerByIdController,
  createBannerController,
  updateBannerController,
  deleteBannerController,
} from "../controllers/banner.controller.js";
import uploadBanner from "../../middleware/uploadBanner.middleware.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();

// semua route banner admin wajib login
router.use(authAdmin);

// GET /admin/banner
router.get("/", getAllBannerController);

// GET /admin/banner/:bannerId
router.get("/:bannerId", getBannerByIdController);

// POST /admin/banner
router.post(
  "/",
  uploadBanner.single("gambar"),
  createBannerController
);

// PATCH /admin/banner/:bannerId
router.patch(
  "/:bannerId",
  uploadBanner.single("gambar"),
  updateBannerController
);

// DELETE /admin/banner/:bannerId
router.delete("/:bannerId", deleteBannerController);

export default router;
