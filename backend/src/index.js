import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

// Import routes
import adminRouter from "./modules/routes/admin.route.js";

// Kategori
import kategoriAdminRoute from "./modules/routes/kategori.admin.route.js";
import kategoriUserRoute from "./modules/routes/kategori.user.route.js";

// Menu
import menuAdminRoute from "./modules/routes/menu.admin.route.js";
import menuUserRoute from "./modules/routes/menu.user.route.js";

// Media
import mediaAdminRoute from "./modules/routes/media.admin.route.js";
import mediaUserRoute from "./modules/routes/media.user.route.js";

// Init app
const app = express();
const port = process.env.PORT || 5000;

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================
// Admin Routes (Protected)
// ========================
app.use("/admin/kategori", kategoriAdminRoute);
app.use("/admin/menu", menuAdminRoute);
app.use("/admin/media", mediaAdminRoute);

// ========================
// Admin Auth (Public)
// ========================
app.use("/admin", adminRouter);

// ========================
// User Routes (Public)
// ========================
app.use("/user/kategori", kategoriUserRoute);
app.use("/user/menu", menuUserRoute);
app.use("/user/media", mediaUserRoute);

// ========================
// Static Folder for Uploads
// ========================
app.use("/uploads", express.static("uploads"));

// Run Server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
