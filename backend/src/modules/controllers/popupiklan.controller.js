import popupService from "../services/popupiklan.service.js";

class PopupIklanController {
    async getAll(req, res) {
        const data = await popupService.getAll();
        res.json({ status: true, data });
    }

    async getDetail(req, res) {
        const result = await popupService.getDetail(Number(req.params.id));
        if (!result.status) return res.status(404).json(result);
        res.json(result);
    }

    async create(req, res) {
        try {
            const result = await popupService.create(req.body);
            res.status(201).json(result);
        } catch (err) {
            res.status(400).json({ status: false, message: err.message });
        }
    }

    async update(req, res) {
        const result = await popupService.update(
            Number(req.params.id),
            req.body
        );
        if (!result.status) return res.status(404).json(result);
        res.json(result);
    }

    async delete(req, res) {
        const result = await popupService.delete(Number(req.params.id));
        if (!result.status) return res.status(404).json(result);
        res.json({ status: true, message: "Popup berhasil dihapus" });
    }

    async toggleAktif(req, res) {
        const { id } = req.params;
        const { isAktif } = req.body;

        try {
            const popup = await popupService.toggleAktif(id, isAktif);

            res.json({
                status: true,
                data: popup
            });
        } catch (err) {
            res.status(500).json({
                status: false,
                message: err.message || "Gagal update status popup"
            });
        }
    }

}

export default new PopupIklanController();