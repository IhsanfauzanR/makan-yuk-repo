import multer from "multer";
import fs from "fs";
import path from "path";

const BANNER_UPLOAD_PATH = "uploads/banner";


// pastikan folder uploads/banner ada
if (!fs.existsSync(BANNER_UPLOAD_PATH)) {
  fs.mkdirSync(BANNER_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, BANNER_UPLOAD_PATH);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `banner-${uniqueSuffix}${ext}`);
  },
});

// max 5MB
const uploadBanner = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadBanner;
