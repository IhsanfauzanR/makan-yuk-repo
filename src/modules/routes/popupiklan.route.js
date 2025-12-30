// src/modules/routes/popupiklan.route.js
import express from "express";
import {
    getPopup,
    getPopupDetail,
    addPopup,
    editPopup,
    removePopup,
} from "../controllers/popupiklan.controller.js";

const router = express.Router();

router.get("/", getPopup);
router.get("/:id", getPopupDetail);
router.post("/", addPopup);
router.put("/:id", editPopup);
router.delete("/:id", removePopup);

export default router;