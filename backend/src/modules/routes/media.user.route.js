// src/modules/routes/media.user.route.js

import express from "express";
import MediaController from "../controllers/media.controller.js";

const router = express.Router();
const mediaController = new MediaController();

router.get("/", mediaController.getAll);
router.get("/:id", mediaController.getDetail);
router.get("/menu/:menuId", mediaController.getByMenu);

export default router;