import express from "express";
import voucherController from "../controllers/voucher.controller.js";

const router = express.Router();

router.get("/", (req, res) => voucherController.getAll(req, res));
router.get("/:id", (req, res) => voucherController.getDetail(req, res));
router.post("/", (req, res) => voucherController.create(req, res));
router.put("/:id", (req, res) => voucherController.update(req, res));
router.delete("/:id", (req, res) => voucherController.delete(req, res));

export default router;