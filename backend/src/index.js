import express from "express";
import dotenv from "dotenv";
import cors from "cors";

<<<<<<< Updated upstream
import adminRouter from "./modules/routes/admin.route.js";
import menuRoute from "./modules/routes/menu.route.js";

=======
>>>>>>> Stashed changes
dotenv.config();

// Import routes
import adminRouter from "./modules/routes/admin.route.js";

import kategoriAdminRoute from "./modules/routes/kategori.admin.route.js";
import kategoriUserRoute from "./modules/routes/kategori.user.route.js";

import menuAdminRoute from "./modules/routes/menu.admin.route.js";
import menuUserRoute from "./modules/routes/menu.user.route.js";

import mediaAdminRoute from "./modules/routes/media.admin.route.js";
import mediaUserRoute from "./modules/routes/media.user.route.js";

// Init app
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

<<<<<<< Updated upstream
app.use("/admin", adminRouter);
app.use("/menu", menuRoute);
=======
// Admin routes
app.use("/admin/kategori", kategoriAdminRoute);
app.use("/admin/menu", menuAdminRoute);
app.use("/admin/media", mediaAdminRoute);

// Auth
app.use("/admin", adminRouter);

// User routes
app.use("/user/kategori", kategoriUserRoute);
app.use("/user/menu", menuUserRoute);
app.use("/user/media", mediaUserRoute);

// Static images
>>>>>>> Stashed changes
app.use("/uploads", express.static("uploads"));

// Server
app.listen(port, () => {
<<<<<<< Updated upstream
  console.log(`server jalan di http://localhost:${port}`);
=======
  console.log(`Server berjalan di http://localhost:${port}`);
>>>>>>> Stashed changes
});
