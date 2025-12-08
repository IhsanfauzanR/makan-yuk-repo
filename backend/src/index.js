import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import adminRouter from "./modules/routes/admin.route.js";
import bannerRouter from "./modules/routes/banner.route.js";
import publicBannerRouter from "./modules/routes/public-banner.route.js";
import informasiRouter from "./modules/routes/informasi.route.js";
import publicInformasiRouter from "./modules/routes/public-informasi.route.js";

import kategoriAdminRoute from "./modules/routes/kategori.admin.route.js";
import kategoriUserRoute from "./modules/routes/kategori.user.route.js";
import menuAdminRoute from "./modules/routes/menu.admin.route.js";
import menuUserRoute from "./modules/routes/menu.user.route.js";
import mediaAdminRoute from "./modules/routes/media.admin.route.js";
import mediaUserRoute from "./modules/routes/media.user.route.js";

dotenv.config();

// Init app
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// FILE STATIC
app.use("/uploads", express.static("uploads"));

// BANNER admin
app.use("/admin/banner", bannerRouter);

//ADMIN INFORMASI
app.use("/admin/informasi", informasiRouter);

// ADMIN ROUTER
app.use("/admin", adminRouter);

// ROUTE PUBLIK
app.use("/banner", publicBannerRouter);

//ROUTE INFORMASI
app.use("/informasi", publicInformasiRouter);

// Admin Routes
app.use("/admin/kategori", kategoriAdminRoute);
app.use("/admin/menu", menuAdminRoute);
app.use("/admin/media", mediaAdminRoute);

// Auth Admin
app.use("/admin", adminRouter);

// User Routes (Public)
app.use("/user/kategori", kategoriUserRoute);
app.use("/user/menu", menuUserRoute);
app.use("/user/media", mediaUserRoute);

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
