import express from "express";
import {
    getVouchers,
    getVoucherDetail,
    addVoucher,
    editVoucher,
    deleteVoucher
} from "../controllers/voucher.controller.js";

const router = express.Router();

router.get("/", getVouchers);
router.get("/:id", getVoucherDetail);
router.post("/", addVoucher);
router.put("/:id", editVoucher);
router.delete("/:id", deleteVoucher);

export default router;