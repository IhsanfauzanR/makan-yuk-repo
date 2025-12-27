import express from "express";
import BannerController from "../controllers/banner.controller.js";
import uploadBanner from "../../middleware/uploadBanner.middleware.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();
const bannerController = new BannerController();

// semua route banner admin wajib login
router.use(authAdmin);

// GET /admin/banner
router.get("/", bannerController.getAllBannerIklan);

// GET /admin/banner/:bannerId
router.get("/:bannerId", bannerController.getDetailBannerIklan);

// POST /admin/banner
router.post(
  "/",
  uploadBanner.single("gambar"),
  bannerController.createBannerIklan
);

// PATCH /admin/banner/:bannerId
router.patch(
  "/:bannerId",
  uploadBanner.single("gambar"),
  bannerController.updateBannerIklan
);

// DELETE /admin/banner/:bannerId
router.delete("/:bannerId", bannerController.deleteBannerIklan);

export default router;
