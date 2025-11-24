import QRCode from "qrcode";

export const generateVoucherQR = async(req, res) => {
    try {
        const { kode } = req.body;

        if (!kode)
            return res.status(400).json({ status: false, message: "Kode voucher wajib diisi" });

        const qr = await QRCode.toDataURL(kode);

        res.json({
            status: true,
            kode,
            qr
        });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
};