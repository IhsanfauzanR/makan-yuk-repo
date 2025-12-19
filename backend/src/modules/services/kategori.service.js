// src/modules/services/kategori.service.js

import KategoriRepository from "../repositories/kategori.repository.js";

export default class KategoriService {
    constructor() {
        this.kategoriRepository = new KategoriRepository();
    }

    async getAll() {
        const data = await this.kategoriRepository.findAll();
        return { status: true, code: 200, data };
    }

    async getDetail(id) {
        const kategori = await this.kategoriRepository.findById(id);

        if (!kategori) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        return { status: true, code: 200, data: kategori };
    }

    async create(payload) {
        if (!payload.nama_kategori) {
            return {
                status: false,
                code: 400,
                message: "Nama kategori wajib diisi",
            };
        }

        const data = await this.kategoriRepository.create(payload);
        return { status: true, code: 201, data };
    }

    async update(id, payload) {
        const exist = await this.kategoriRepository.findById(id);

        if (!exist) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        const data = await this.kategoriRepository.update(id, payload);
        return { status: true, code: 200, data };
    }

    async delete(id) {
        const exist = await this.kategoriRepository.findById(id);

        if (!exist) {
            return {
                status: false,
                code: 404,
                message: "Kategori tidak ditemukan",
            };
        }

        await this.kategoriRepository.delete(id);
        return {
            status: true,
            code: 200,
            message: "Kategori berhasil dihapus",
        };
    }
}
