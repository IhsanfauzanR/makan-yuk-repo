import multer from "multer";
import fs from "fs";
import path from "path";

const MEDIA_UPLOAD_PATH = "uploads/media/";

// Pastikan folder uploads/media ada
if (!fs.existsSync(MEDIA_UPLOAD_PATH)) {
  fs.mkdirSync(MEDIA_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, MEDIA_UPLOAD_PATH);
  },

  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `media-${uniqueSuffix}${ext}`);
  },
});

// max 5MB
const uploadMedia = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadMedia;
