import informasiService from "../services/informasi.service.js";

// GET INFORMASI RESTORAN (ADMIN & PUBLIC)
const getInformasiController = async (req, res) => {
  try {
    const data = await informasiService.get();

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
};

// UPDATE INFORMASI RESTORAN (ADMIN)
const updateInformasiController = async (req, res) => {
  try {
    const { jam_buka, visi, misi, latar_belakang } = req.body;

    const logoFile = req.files?.logo?.[0] || null;
    const favIconFile = req.files?.fav_icon?.[0] || null;

    const updated = await informasiService.update({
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
};

export {
  getInformasiController,
  updateInformasiController,
};
