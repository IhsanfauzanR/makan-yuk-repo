// src/modules/services/kategori.service.js

import prisma from "../../db/index.js";

// GET ALL
const findAllKategori = async () => {
    return await prisma.kategori_menu.findMany({
        include: { menu: true },
    });
};

// GET BY ID
const findKategoriById = async (kategoriId) => {
    return await prisma.kategori_menu.findUnique({
        where: { id: Number(kategoriId) },
        include: { menu: true },
    });
};

// CREATE
const createKategori = async (kategoriData) => {
    return await prisma.kategori_menu.create({
        data: {
            nama_kategori: kategoriData.nama_kategori,
        },
    });
};

// UPDATE
const updateKategori = async (kategoriId, kategoriData) => {
    return await prisma.kategori_menu.update({
        where: { id: Number(kategoriId) },
        data: {
            nama_kategori: kategoriData.nama_kategori,
        },
    });
};

// DELETE
const deleteKategori = async (kategoriId) => {
    return await prisma.kategori_menu.delete({
        where: { id: Number(kategoriId) },
    });
};

export {
    findAllKategori,
    findKategoriById,
    createKategori,
    updateKategori,
    deleteKategori,
};
