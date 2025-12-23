import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "src/upload/voucher");
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const filename = `voucher-${Date.now()}${ext}`;
        cb(null, filename);
    },
});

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

const uploadVoucher = multer({
    storage,
    fileFilter,
});

export default uploadVoucher;