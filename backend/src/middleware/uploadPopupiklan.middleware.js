import multer from "multer";
import fs from "fs";
import path from "path";

const POPUP_UPLOAD_PATH = "uploads/popupiklan";

// pastikan folder uploads/popupiklan ada
if (!fs.existsSync(POPUP_UPLOAD_PATH)) {
  fs.mkdirSync(POPUP_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, POPUP_UPLOAD_PATH);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `popup-${uniqueSuffix}${ext}`);
  },
});

// maksimal 5MB
const uploadPopupIklan = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadPopupIklan;
