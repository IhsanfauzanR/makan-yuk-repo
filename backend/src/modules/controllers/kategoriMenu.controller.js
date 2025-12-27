// src/modules/controllers/kategoriMenu.controller.js
import KategoriMenuService from "../services/kategoriMenu.service.js";

export default class KategoriMenuController {
    constructor() {
        this.kategoriMenuService = new KategoriMenuService();

        // bind supaya aman dipakai di router
        this.getAllKategoriMenu = this.getAllKategoriMenu.bind(this);
        this.getDetailKategoriMenu = this.getDetailKategoriMenu.bind(this);
        this.createKategoriMenu = this.createKategoriMenu.bind(this);
        this.updateKategoriMenu = this.updateKategoriMenu.bind(this);
        this.deleteKategoriMenu = this.deleteKategoriMenu.bind(this);
    }

    async getAllKategoriMenu(req, res) {
        try {
            const result = await this.kategoriMenuService.getAllKategoriMenu();
            res.status(result.code).json({ status: true, data: result.data });
        } catch (e) {
            res.status(500).json({ status: false, message: e.message });
        }
    }

    async getDetailKategoriMenu(req, res) {
        try {
            const result = await this.kategoriMenuService.getDetailKategoriMenu(Number(req.params.id));
            res.status(result.code).json(
                result.status
                    ? { status: true, data: result.data }
                    : result
            );
        } catch (e) {
            res.status(500).json({ status: false, message: e.message });
        }
    }

    async createKategoriMenu(req, res) {
        try {
            const result = await this.kategoriMenuService.createKategoriMenu(req.body);
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }

    async updateKategoriMenu(req, res) {
        try {
            const result = await this.kategoriMenuService.updateKategoriMenu(
                Number(req.params.id),
                req.body
            );
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }

    async deleteKategoriMenu(req, res) {
        try {
            const result = await this.kategoriMenuService.deleteKategoriMenu(Number(req.params.id));
            res.status(result.code).json(result);
        } catch (e) {
            res.status(400).json({ status: false, message: e.message });
        }
    }
}
