import voucherService from "../services/voucher.service.js";

class VoucherController {
    async getAll(req, res) {
        try {
            const data = await voucherService.getAll();
            res.json({ status: true, data });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    async getDetail(req, res) {
        try {
            const id = Number(req.params.id);
            const result = await voucherService.getDetail(id);

            if (!result.status) {
                return res.status(404).json(result);
            }

            res.json(result);
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    async create(req, res) {
        try {
            const result = await voucherService.create(req.body);
            res.status(201).json(result);
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const result = await voucherService.update(id, req.body);

            if (!result.status) {
                return res.status(404).json(result);
            }

            res.json(result);
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            const result = await voucherService.delete(id);

            if (!result.status) {
                return res.status(404).json(result);
            }

            res.json({ status: true, message: "Voucher berhasil dihapus" });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }
}

export default new VoucherController();