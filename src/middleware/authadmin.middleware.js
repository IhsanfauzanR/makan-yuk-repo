import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
    try {
        // 1. Ambil Authorization Header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                status: false,
                message: "Authorization header tidak ada",
            });
        }

        // 2. Format harus: Bearer token
        const [type, token] = authHeader.split(" ");

        if (type !== "Bearer" || !token) {
            return res.status(401).json({
                status: false,
                message: "Format token salah (Bearer token)",
            });
        }

        // 3. Ambil secret
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            return res.status(500).json({
                status: false,
                message: "JWT_SECRET belum diset",
            });
        }

        // 4. Verifikasi token
        const decoded = jwt.verify(token, secret);

        // 5. Simpan info admin ke request
        req.admin = {
            id: decoded.id,
            email: decoded.email,
        };

        // 6. Lolos → lanjut ke controller
        next();
    } catch (error) {
        return res.status(401).json({
            status: false,
            message: "Token tidak valid atau sudah kadaluarsa",
            error: error.message,
        });
    }
};

export default authAdmin;