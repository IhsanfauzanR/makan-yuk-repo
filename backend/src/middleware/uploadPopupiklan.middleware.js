import multer from "multer";
import path from "path";

// ===============================
// STORAGE CONFIG
// ===============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/upload/popupiklan");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `popupiklan-${Date.now()}${ext}`;
    cb(null, filename);
  },
});

// ===============================
// FILE FILTER
// ===============================
const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/png" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/jpeg"
  ) {
    cb(null, true);
  } else {
    cb(new Error("File harus gambar (png/jpg/jpeg)"), false);
  }
};

// ===============================
// MULTER INSTANCE
// ===============================
const uploadPopupIklan = multer({
  storage,
  fileFilter,
});

export default uploadPopupIklan;