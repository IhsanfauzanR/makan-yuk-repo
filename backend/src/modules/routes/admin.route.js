// src/modules/routes/admin.route.js

import express from "express";
import AdminController from "../controllers/admin.controller.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();
const adminController = new AdminController();

router.get("/", authAdmin, adminController.getAllBannerIklan);
router.post("/", adminController.createBannerIklan);

// login
router.post("/login", adminController.loginBannerIklan);

// dynamic routes
router.get("/:adminId", authAdmin, adminController.getByIdBannerIklan);
router.delete("/:adminId", authAdmin, adminController.deleteBannerIklan);

export default router;
