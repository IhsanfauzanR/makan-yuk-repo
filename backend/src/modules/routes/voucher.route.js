import express from "express";
import voucherController from "../controllers/voucher.controller.js";
import uploadVoucher from "../../middleware/uploadVoucher.middleware.js";

const router = express.Router();

router.get("/", voucherController.getAll);
router.get("/:id", voucherController.getDetail);

router.post(
  "/",
  uploadVoucher.single("image"), 
  voucherController.create
);

router.put(
  "/:id",
  uploadVoucher.single("image"),
  voucherController.update
);

router.delete("/:id", voucherController.delete);

export default router;
