import multer from "multer";
import fs from "fs";
import path from "path";

const MENU_UPLOAD_PATH = "uploads/menu/";

// Pastikan folder uploads/menu ada
if (!fs.existsSync(MENU_UPLOAD_PATH)) {
  fs.mkdirSync(MENU_UPLOAD_PATH, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, MENU_UPLOAD_PATH);
  },

  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `menu-${uniqueSuffix}${ext}`);
  },
});

// max 5MB
const uploadMenu = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadMenu;
