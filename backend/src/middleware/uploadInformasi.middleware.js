import multer from "multer";
import fs from "fs";
import path from "path";

const INFORMASI_UPLOAD_PATH = "uploads/informasi";

// Pastikan folder uploads/informasi ada
if (!fs.existsSync(INFORMASI_UPLOAD_PATH)) {
  fs.mkdirSync(INFORMASI_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, INFORMASI_UPLOAD_PATH);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `informasi-${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

// max upload = 5 MB
const uploadInformasi = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
}).fields([
  { name: "logo", maxCount: 1 },
  { name: "fav_icon", maxCount: 1 },
  { name: "latar_belakang", maxCount: 1 },
]);

export default uploadInformasi;
