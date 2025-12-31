// src/modules/routes/menu.user.route.js

import express from "express";
import {
  getMenu,
  getMenuDetail,
  getBestSellerMenu,
} from "../controllers/menu.controller.js";

const router = express.Router();
const menuController = new MenuController();

router.get("/", getMenu);

router.get("/best-seller", getBestSellerMenu);

router.get("/:id", getMenuDetail);

export default router;