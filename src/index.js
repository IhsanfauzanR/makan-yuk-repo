import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import adminRouter from "./modules/routes/admin.route.js"


dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/admin", adminRouter)




app.listen(port, () => {
  console.log(`server jalan di http://localhost:${port}`);
});
