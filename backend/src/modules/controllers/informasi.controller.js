// src/modules/controllers/informasi.controller.js
// Controller Layer - OOP (Class-based, response tidak diubah)

import InformasiService from "../services/informasi.service.js";

export default class InformasiController {
  constructor() {
    this.informasiService = new InformasiService();

    this.getInformasiRestoran = this.getInformasiRestoran.bind(this);
    this.updateInformasiRestoran = this.updateInformasiRestoran.bind(this);
  }

  // GET INFORMASI (ADMIN & PUBLIC)
  async getInformasiRestoran(req, res) {
    try {
      const data = await this.informasiService.getInformasiRestoran();

      res.status(200).json({
        success: true,
        code: 200,
        message: "Berhasil mendapatkan informasi restoran",
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        code: 500,
        error: error.message,
      });
    }
  }

  // UPDATE INFORMASI (ADMIN)
  async updateInformasiRestoran(req, res) {
    try {
      const { jam_buka, visi, misi, latar_belakang } = req.body;

      const logoFile = req.files?.logo?.[0] || null;
      const favIconFile = req.files?.fav_icon?.[0] || null;

      const updated = await this.informasiService.updateInformasiRestoran({
        jam_buka,
        visi,
        misi,
        latar_belakang,
        logoFile,
        favIconFile,
        adminId: req.adminId,
      });

      res.status(200).json({
        success: true,
        code: 200,
        message: "Informasi restoran berhasil diperbarui",
        data: updated,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        code: 400,
        error: error.message,
      });
    }
  }
}
