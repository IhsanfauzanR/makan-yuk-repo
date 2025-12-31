import multer from "multer";
import fs from "fs";
import path from "path";

const VOUCHER_UPLOAD_PATH = "uploads/voucher";

// pastikan folder uploads/voucher ada
if (!fs.existsSync(VOUCHER_UPLOAD_PATH)) {
  fs.mkdirSync(VOUCHER_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, VOUCHER_UPLOAD_PATH);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `voucher-${uniqueSuffix}${ext}`);
  },
});

// max 5MB
const uploadVoucher = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadVoucher;
