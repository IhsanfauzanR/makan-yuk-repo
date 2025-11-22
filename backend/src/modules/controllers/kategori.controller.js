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
    const kategori = await getAllKategoriService();
    res.status(200).json({
      status: true,
      message: "Berhasil mengambil semua kategori",
      data: kategori,
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const getKategoriDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await getKategoriDetailService(id);

    res.status(result.code).json(result);
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const addKategori = async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    const result = await createKategoriService({ nama_kategori });

    res.status(result.code).json(result);
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const editKategori = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_kategori } = req.body;

    const result = await updateKategoriService(id, { nama_kategori });

    res.status(result.code).json(result);
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const deleteKategori = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteKategoriService(id);

    res.status(result.code).json(result);
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export {
  getKategori,
  getKategoriDetail,
  addKategori,
  editKategori,
  deleteKategori,
};
