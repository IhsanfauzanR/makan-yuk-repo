import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import adminRouter from "./modules/routes/admin.route.js";
import bannerRouter from "./modules/routes/banner.route.js";
import publicBannerRouter from "./modules/routes/public-banner.route.js";
import informasiRouter from "./modules/routes/informasi.route.js";
import publicInformasiRouter from "./modules/routes/public-informasi.route.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cors());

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


app.listen(port, () => {
  console.log(`server jalan di http://localhost:${port}`);
});
