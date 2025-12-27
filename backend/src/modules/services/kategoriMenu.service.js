// src/modules/services/kategoriMenu.service.js

import KategoriMenuRepository from "../repositories/kategoriMenu.repository.js";

export default class KategoriMenuService {
    constructor() {
        this.kategoriMenuRepository = new KategoriMenuRepository();
    }

    async getAllKategoriMenu() {
        const data = await this.kategoriMenuRepository.findAllKategoriMenu();
        return { status: true, code: 200, data };
    }

    async getDetailKategoriMenu(id) {
        const kategori = await this.kategoriMenuRepository.findByIdKategoriMenu(id);

        if (!kategori) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        return { status: true, code: 200, data: kategori };
    }

    async createKategorimenu(payload) {
        if (!payload.nama_kategori) {
            return {
                status: false,
                code: 400,
                message: "Nama kategori wajib diisi",
            };
        }

        const data = await this.kategoriRepository.createKategoriMenu(payload);
        return { status: true, code: 201, data };
    }

    async updateKategoriMenu(id, payload) {
        const exist = await this.kategoriMenuRepository.findByIdKategoriMenu(id);

        if (!exist) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        const data = await this.kategoriMenuRepository.updateKategoriMenu(id, payload);
        return { status: true, code: 200, data };
    }

    async deleteKategoriMenu(id) {
        const exist = await this.kategoriMenuRepository.findByIdKategoriMenu(id);

        if (!exist) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        await this.kategoriMenuRepository.delete(id);
        return {
            status: true,
            code: 200,
            message: "Kategori berhasil dihapus",
        };
    }
}
