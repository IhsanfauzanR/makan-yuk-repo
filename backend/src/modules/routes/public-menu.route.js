// src/modules/routes/menu.user.route.js

import express from "express";
import MenuController from "../controllers/menu.controller.js";

const router = express.Router();
const controller = new MenuController();

// USER MENU
router.get("/", controller.getAllMenu);
router.get("/best-seller", controller.getBestSellerMenu);
router.get("/:id", controller.getMenuDetail);

export default router;
