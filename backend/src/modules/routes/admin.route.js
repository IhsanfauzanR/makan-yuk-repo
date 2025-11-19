// folder ini khusus buat ngatur routingan

import express from "express"
import { getAdminByIdController, getAllAdminController } from "../controllers/admin.controller.js";
const router = express.Router()

router.get("/", getAllAdminController)
router.get("/:adminId", getAdminByIdController);

export default router