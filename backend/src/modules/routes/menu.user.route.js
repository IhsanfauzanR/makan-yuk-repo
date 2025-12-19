// src/modules/routes/menu.user.route.js

import express from "express";
import MenuController from "../controllers/menu.controller.js";

const router = express.Router();
const menuController = new MenuController();

router.get("/", menuController.getAll);
router.get("/:id", menuController.getDetail);

export default router;