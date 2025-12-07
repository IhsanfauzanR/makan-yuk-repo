// src/modules/controllers/kategori.controller.js

import {
    getAllKategoriService,
    getKategoriDetailService,
    createKategoriService,
    updateKategoriService,
    deleteKategoriService,
} from "../services/kategori.service.js";

const getKategori = async (req, res) => {
    try {
        const data = await getAllKategoriService();

        res.json({
            status: true,
            data: data.data, // sama seperti getMenu
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message,
        });
    }
};

const getKategoriDetail = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await getKategoriDetailService(id);

        if (!result.status) {
            return res.status(404).json({
                status: false,
                message: result.message,
            });
        }

        res.json({
            status: true,
            data: result.data,
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message,
        });
    }
};

const addKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        const result = await createKategoriService({ nama_kategori });

        if (!result.status) {
            return res.status(result.code).json({
                status: false,
                message: result.message,
            });
        }

        res.status(201).json({
            status: true,
            data: result.data,
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
        });
    }
};

const editKategori = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nama_kategori } = req.body;

        const result = await updateKategoriService(id, { nama_kategori });

        if (!result.status) {
            return res.status(result.code).json({
                status: false,
                message: result.message,
            });
        }

        res.json({
            status: true,
            data: result.data,
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
        });
    }
};

const deleteKategori = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await deleteKategoriService(id);

        if (!result.status) {
            return res.status(result.code).json({
                status: false,
                message: result.message,
            });
        }

        res.json({
            status: true,
            message: "Kategori berhasil dihapus",
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
        });
    }
};

export {
    getKategori,
    getKategoriDetail,
    addKategori,
    editKategori,
    deleteKategori,
};
