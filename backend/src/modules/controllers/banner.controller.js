import {
  getAllBannerService,
  getBannerByIdService,
  getActiveBannerService,
  createBannerService,
  updateBannerService,
  deleteBannerService,
} from "../services/banner.service.js";

// ============== ADMIN CONTROLLER ==================

const getAllBannerController = async (req, res) => {
  try {
    const banners = await getAllBannerService();

    res.status(200).json({
      success: true,
      code: 200,
      message: "Berhasil mendapatkan daftar banner",
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      code: 500,
      error: "Gagal mengambil data banner",
      details: error.message,
    });
  }
};

const getBannerByIdController = async (req, res) => {
  try {
    const bannerId = parseInt(req.params.bannerId);
    const banner = await getBannerByIdService(bannerId);

    res.status(200).json({
      success: true,
      code: 200,
      message: "Berhasil mendapatkan data banner",
      data: banner,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      code: 404,
      error: error.message,
    });
  }
};

const createBannerController = async (req, res) => {
  try {
    const { judul, tautan, isAktif } = req.body;
    const file = req.file;

    const banner = await createBannerService({
      judul,
      tautan,
      isAktif,
      file,
      adminId: req.adminId,
    });

    res.status(201).json({
      success: true,
      code: 201,
      message: "Banner berhasil dibuat",
      data: banner,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      code: 400,
      error: error.message,
    });
  }
};

const updateBannerController = async (req, res) => {
  try {
    const bannerId = parseInt(req.params.bannerId);
    const { judul, tautan, isAktif } = req.body;
    const file = req.file;

    const banner = await updateBannerService(bannerId, {
      judul,
      tautan,
      isAktif,
      file,
      adminId: req.adminId,
    });

    res.status(200).json({
      success: true,
      code: 200,
      message: "Banner berhasil diperbarui",
      data: banner,
    });
  } catch (error) {
    const status = error.message === "Banner tidak ditemukan" ? 404 : 400;
    res.status(status).json({
      success: false,
      code: status,
      error: error.message,
    });
  }
};

const deleteBannerController = async (req, res) => {
  try {
    const bannerId = parseInt(req.params.bannerId);
    await deleteBannerService(bannerId);

    res.status(200).json({
      success: true,
      code: 200,
      message: "Banner berhasil dihapus",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      code: 404,
      error: error.message,
    });
  }
};

// ============== PUBLIC CONTROLLER ==================

const getActiveBannerController = async (req, res) => {
  try {
    const banners = await getActiveBannerService();

    res.status(200).json({
      success: true,
      code: 200,
      message: "Berhasil mendapatkan banner aktif",
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      code: 500,
      error: "Gagal mengambil banner aktif",
      details: error.message,
    });
  }
};

export {
  getAllBannerController,
  getBannerByIdController,
  createBannerController,
  updateBannerController,
  deleteBannerController,
  getActiveBannerController,
};
