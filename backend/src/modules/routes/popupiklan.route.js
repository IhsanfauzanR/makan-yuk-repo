import express from "express";
import popupController from "../controllers/popupiklan.controller.js";

const router = express.Router();

router.get("/", (req, res) => popupController.getAll(req, res));
router.get("/:id", (req, res) => popupController.getDetail(req, res));
router.post("/", (req, res) => popupController.create(req, res));
router.put("/:id", (req, res) => popupController.update(req, res));
router.delete("/:id", (req, res) => popupController.delete(req, res));

export default router;