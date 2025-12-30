import express from "express";
import popupController from "../controllers/popupiklan.controller.js";

const router = express.Router();

router.get("/", popupController.getAll);
router.get("/:id", popupController.getDetail);
router.post("/", popupController.create);
router.put("/:id", popupController.update);
router.delete("/:id", popupController.delete);
router.patch("/:id/toggle", popupController.toggleAktif);


export default router;