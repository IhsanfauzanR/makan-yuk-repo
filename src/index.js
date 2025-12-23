import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import adminRouter from "./modules/routes/admin.route.js";
import voucherRouter from "./modules/routes/voucher.route.js";
import popupiklanRouter from "./modules/routes/popupiklan.route.js";
import uploadVoucherMiddleware from "./middleware/uploadvoucher.middleware.js";


dotenv.config();

class App {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;

        this.initMiddleware();
        this.initRoutes();
        this.startServer();
    }

    initMiddleware() {
        this.app.use(cors());
        this.app.use(express.json());
    }

    initRoutes() {
        this.app.use("/admin", adminRouter);
        this.app.use("/voucher", voucherRouter);
        this.app.use("/popupiklan", popupiklanRouter);

        this.app.get("/", (req, res) => {
            res.send("API MakanYuk jalan 🔥");
        });
    }

    startServer() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Server running at http://localhost:${this.port}`);
        });
    }
}

new App();