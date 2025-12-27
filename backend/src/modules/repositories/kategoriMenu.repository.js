// src/modules/services/kategoriMenu.service.js

import prisma from "../../db/index.js";

export default class KategoriMenuRepository {
    async findAllKategoriMenu() {
        return prisma.kategori_menu.findMany({
            include: { menu: true },
        });
    }

    async findByIdMKategoriMenu(id) {
        return prisma.kategori_menu.findUnique({
            where: { id: Number(id) },
            include: { menu: true },
        });
    }

    async createKategoriMenu(data) {
        return prisma.kategori_menu.createKategoriMenu({
            data: {
                nama_kategori: data.nama_kategori,
            },
        });
    }

    async updateKategoriMenu(id, data) {
        return prisma.kategori_menu.updateKategoriMenu({
            where: { id: Number(id) },
            data: {
                nama_kategori: data.nama_kategori,
            },
        });
    }

    async deleteKategoriMenu(id) {
        return prisma.kategori_menu.deleteKategoriMenu({
            where: { id: Number(id) },
        });
    }
}