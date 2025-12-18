// src/modules/services/kategori.service.js

import prisma from "../../db/index.js";

export default class KategoriRepository {
    async findAll() {
        return prisma.kategori_menu.findMany({
            include: { menu: true },
        });
    }

    async findById(id) {
        return prisma.kategori_menu.findUnique({
            where: { id: Number(id) },
            include: { menu: true },
        });
    }

    async create(data) {
        return prisma.kategori_menu.create({
            data: {
                nama_kategori: data.nama_kategori,
            },
        });
    }

    async update(id, data) {
        return prisma.kategori_menu.update({
            where: { id: Number(id) },
            data: {
                nama_kategori: data.nama_kategori,
            },
        });
    }

    async delete(id) {
        return prisma.kategori_menu.delete({
            where: { id: Number(id) },
        });
    }
}