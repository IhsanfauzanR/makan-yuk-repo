import express from "express";
import {
    getVoucher,
    getVoucherDetail,
    createVoucher,
    updateVoucher,
    deleteVoucher,
} from "../controllers/voucher.controller.js";

const router = express.Router();

router.get("/", getVoucher);
router.get("/:id", getVoucherDetail);
router.post("/", createVoucher);
router.put("/:id", updateVoucher);
router.delete("/:id", deleteVoucher);

export default router;