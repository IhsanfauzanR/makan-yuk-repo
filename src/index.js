import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import adminRouter from "./modules/routes/admin.route.js";
import voucherRouter from "./modules/routes/voucher.route.js";
import popupiklanRouter from "./modules/routes/popupiklan.route.js";


dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cors());

// ==== ROUTES ====
app.use("/admin", adminRouter);
app.use("/voucher", voucherRouter);
app.use("/popupiklan", popupiklanRouter);

app.listen(port, () => {
    console.log(`server jalan di http://localhost:${port}`);
});