// src/modules/routes/menu.user.route.js

import express from "express";
import { getMenu, getMenuDetail } from "../controllers/menu.controller.js";

const router = express.Router();

router.get("/", getMenu);
router.get("/:id", getMenuDetail);

export default router;
