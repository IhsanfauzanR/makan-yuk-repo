// folder ini khusus buat ngatur routingan

import express from "express";
import {
  createAdminController,
  deleteAdminByIdController,
  getAdminByIdController,
  getAllAdminController,
} from "../controllers/admin.controller.js";
const router = express.Router();

router.get("/", getAllAdminController);
router.get("/:adminId", getAdminByIdController);
router.post("/", createAdminController);
// router.patch("/:adminId",  )
router.delete("/:adminId", deleteAdminByIdController)

export default router;
