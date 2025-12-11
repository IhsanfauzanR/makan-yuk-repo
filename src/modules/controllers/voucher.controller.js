import {
    getAllVoucherService,
    getVoucherDetailService,
    createVoucherService,
    updateVoucherService,
    deleteVoucherService,
} from "../services/voucher.service.js";

export const getVoucher = async(req, res) => {
    try {
        const data = await getAllVoucherService();
        res.json({ status: true, data });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const getVoucherDetail = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await getVoucherDetailService(id);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const createVoucher = async(req, res) => {
    try {
        const result = await createVoucherService(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const updateVoucher = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await updateVoucherService(id, req.body);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const deleteVoucher = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await deleteVoucherService(id);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json({ status: true, message: "Voucher berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};