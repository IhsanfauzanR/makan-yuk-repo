import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            code: 401,
            error: "Token tidak ditemukan. Silakan login dulu.",
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET belum diset di .env");
        }

        const decoded = jwt.verify(token, secret);

        // simpan info admin ke request
        req.adminId = decoded.id;
        req.adminEmail = decoded.email;

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            code: 401,
            error: "Token tidak valid atau sudah kadaluarsa",
            details: error.message,
        });
    }
};

export default authAdmin;