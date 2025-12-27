// src/modules/routes/media.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import MediaController from "../controllers/media.controller.js";

const router = express.Router();
const mediaController = new MediaController();

router.use(authAdmin);

router.get("/", mediaController.getAll);
router.get("/:id", mediaController.getDetail);
router.post("/", mediaController.create);
router.put("/:id", mediaController.update);
router.delete("/:id", mediaController.delete);

export default router;
