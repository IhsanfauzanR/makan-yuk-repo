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
    const result = await getAllKategoriService();
    return res.status(result.code).json(result);
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

const getKategoriDetail = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await getKategoriDetailService(id);

    return res.status(result.code).json(result);
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

const addKategori = async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    const result = await createKategoriService({ nama_kategori });

    return res.status(result.code).json(result);
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

const editKategori = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama_kategori } = req.body;

    const result = await updateKategoriService(id, { nama_kategori });

    return res.status(result.code).json(result);
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

const deleteKategori = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await deleteKategoriService(id);

    return res.status(result.code).json(result);
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export {
  getKategori,
  getKategoriDetail,
  addKategori,
  editKategori,
  deleteKategori,
};
