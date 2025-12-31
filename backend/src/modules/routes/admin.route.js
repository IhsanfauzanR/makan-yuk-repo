// src/modules/routes/admin.route.js

import express from "express";
import AdminController from "../controllers/admin.controller.js";
import authAdmin from "../../middleware/authAdmin.middleware.js";

const router = express.Router();
const adminController = new AdminController();

router.get("/", authAdmin, adminController.getAllAdmin);
router.post("/", adminController.createAdmin);


// login
router.post("/login", adminController.loginAdmin);
router.patch("/:adminId", authAdmin, adminController.updateAdmin);

// dynamic routes
router.get("/:adminId", authAdmin, adminController.getByIdAdmin);
router.delete("/:adminId", authAdmin, adminController.deleteAdmin);

export default router;
