// src/modules/services/kategori.service.js

import {
    findAllKategori,
    findKategoriById,
    createKategori,
    updateKategori,
    deleteKategori,
} from "../repositories/kategori.repository.js";

const getAllKategoriService = async () => {
    const kategori = await findAllKategori();
    return {
        status: true,
        code: 200,
        data: kategori,
    };
};

const getKategoriDetailService = async (id) => {
    const kategori = await findKategoriById(id);

    if (!kategori) {
        return {
            status: false,
            code: 404,
            message: "Kategori tidak ditemukan",
        };
    }

    return {
        status: true,
        code: 200,
        data: kategori,
    };
};

const createKategoriService = async ({ nama_kategori }) => {
    if (!nama_kategori) {
        return {
            status: false,
            code: 400,
            message: "Nama kategori wajib diisi",
        };
    }

    const newKategori = await createKategori({ nama_kategori });

    return {
        status: true,
        code: 201,
        data: newKategori,
    };
};

const updateKategoriService = async (id, { nama_kategori }) => {
    const kategori = await findKategoriById(id);

    if (!kategori) {
        return {
            status: false,
            code: 404,
            message: "Kategori tidak ditemukan",
        };
    }

    const updated = await updateKategori(id, { nama_kategori });

    return {
        status: true,
        code: 200,
        data: updated,
    };
};

const deleteKategoriService = async (id) => {
    const kategori = await findKategoriById(id);

    if (!kategori) {
        return {
            status: false,
            code: 404,
            message: "Kategori tidak ditemukan",
        };
    }

    await deleteKategori(id);

    return {
        status: true,
        code: 200,
        message: "Kategori berhasil dihapus",
    };
};

export {
    getAllKategoriService,
    getKategoriDetailService,
    createKategoriService,
    updateKategoriService,
    deleteKategoriService,
};
