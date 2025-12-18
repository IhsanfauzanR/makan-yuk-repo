// src/modules/routes/menu.admin.route.js

import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import uploadMenu from "../../middleware/uploadMenu.middleware.js";
import MenuController from "../controllers/menu.controller.js";

const router = express.Router();
const menuController = new MenuController();

router.use(authAdmin);

router.get("/", menuController.getAll);
router.get("/:id", menuController.getDetail);
router.post("/", uploadMenu.single("foto"), menuController.create);
router.put("/:id", uploadMenu.single("foto"), menuController.update);
router.delete("/:id", menuController.delete);

export default router;