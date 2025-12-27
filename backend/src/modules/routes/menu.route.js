// src/modules/routes/menu.admin.route.js
import express from "express";
import authAdmin from "../../middleware/authAdmin.middleware.js";
import uploadMenu from "../../middleware/uploadMenu.middleware.js";
import MenuController from "../controllers/menu.controller.js";

const router = express.Router();
const controller = new MenuController();

router.use(authAdmin);

// ADMIN MENU
router.get("/", controller.getAllMenu);
router.get("/:id", controller.getMenuDetail);
router.post("/", uploadMenu.single("foto"), controller.addMenu);
router.put("/:id", uploadMenu.single("foto"), controller.editMenu);
router.delete("/:id", controller.deleteMenu);

export default router;
