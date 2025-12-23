import express from "express";
import adminController from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/", (req, res) => adminController.getAll(req, res));
router.get("/:adminId", (req, res) => adminController.getById(req, res));
router.post("/", (req, res) => adminController.create(req, res));
router.delete("/:adminId", (req, res) => adminController.delete(req, res));

export default router;