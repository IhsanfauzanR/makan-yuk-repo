import KategoriService from "../services/kategori.service.js";

export default class KategoriController {
    constructor() {
        this.kategoriService = new KategoriService();

        // bind supaya aman dipakai di router
        this.getAll = this.getAll.bind(this);
        this.getDetail = this.getDetail.bind(this);
        this.create = this.create.bind(this);
        this.update = this.update.bind(this);
        this.delete = this.delete.bind(this);
    }

    async getAll(req, res) {
        try {
            const result = await this.kategoriService.getAll();
            res.status(result.code).json({ status: true, data: result.data });
        } catch (e) {
            res.status(500).json({ status: false, message: e.message });
        }
    }

    async getDetail(req, res) {
        try {
            const result = await this.kategoriService.getDetail(Number(req.params.id));
            res.status(result.code).json(
                result.status
                    ? { status: true, data: result.data }
                    : result
            );
        } catch (e) {
            res.status(500).json({ status: false, message: e.message });
        }
    }

    async create(req, res) {
        try {
            const result = await this.kategoriService.create(req.body);
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }

    async update(req, res) {
        try {
            const result = await this.kategoriService.update(
                Number(req.params.id),
                req.body
            );
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }

    async delete(req, res) {
        try {
            const result = await this.kategoriService.delete(Number(req.params.id));
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }
}
