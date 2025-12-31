import MenuService from "../services/menu.service.js";

<<<<<<< HEAD
const getMenu = async (req, res) => {
  try {
    const data = await getAllMenu();
    res.json({ status: true, data });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }

const getMenuDetail = async (req, res) => {
  try {
    const data = await getMenuById(Number(req.params.id));
    res.json({ status: true, data });
  } catch (error) {
    res.status(404).json({
      status: false,
      message: error.message,
    });
  }
};

const addMenu = async (req, res) => {
  try {
    const adminId = req.adminId;

    const payload = {
      ...req.body,
      admin_id: adminId,
      foto: req.file?.filename || null,
    };

    if (payload.is_terfavorit !== undefined) {
      payload.is_terfavorit =
        payload.is_terfavorit === true ||
        payload.is_terfavorit === "true" ||
        payload.is_terfavorit === "1" ||
        payload.is_terfavorit === 1;
    }

    const data = await createMenuService(payload);

    res.status(201).json({
      status: true,
      message: "Menu berhasil dibuat",
      data,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }

const editMenu = async (req, res) => {
  try {
=======
export default class MenuController {
  constructor() {
    this.menuService = new MenuService();

    this.getAllMenu = this.getAllMenu.bind(this);
    this.getMenuDetail = this.getMenuDetail.bind(this);
    this.addMenu = this.addMenu.bind(this);
    this.editMenu = this.editMenu.bind(this);
    this.deleteMenu = this.deleteMenu.bind(this);
    this.getBestSellerMenu = this.getBestSellerMenu.bind(this);
  }

  async getAllMenu(req, res) {
    const result = await this.menuService.getAllMenu();
    res.status(result.code).json({ status: true, data: result.data });
  }

  async getMenuDetail(req, res) {
    const result = await this.menuService.getDetailMenu(
      Number(req.params.id)
    );
    res.status(result.code).json(result);
  }

  async addMenu(req, res) {
>>>>>>> adjustment
    const payload = {
      ...req.body,
      admin_id: req.adminId,
      foto: req.file?.filename || null,
      is_terfavorit:
        req.body.is_terfavorit === true ||
        req.body.is_terfavorit === "true" ||
        req.body.is_terfavorit === "1" ||
        req.body.is_terfavorit === 1,
    };

    const result = await this.menuService.createMenu(payload);

    res.status(result.code).json({
      status: true,
      message: "Menu berhasil dibuat",
      data: result.data,
    });
  }

  async editMenu(req, res) {
    const payload = {
      ...req.body,
      admin_id: req.adminId,
      foto: req.file?.filename || null,
      is_terfavorit:
        req.body.is_terfavorit === true ||
        req.body.is_terfavorit === "true" ||
        req.body.is_terfavorit === "1" ||
        req.body.is_terfavorit === 1,
    };

    const result = await this.menuService.updateMenu(
      Number(req.params.id),
      payload
    );

    res.status(result.code).json({
      status: true,
      message: "Menu berhasil diperbarui",
      data: result.data,
    });
<<<<<<< HEAD
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message,
    });
  }

  async create(req, res) {
    try {
      let payload = {
        ...req.body,
        admin_id: req.adminId,
        foto: req.file?.filename || null,
      };

    res.json({
      status: true,
      message: "Menu berhasil dihapus",
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }

const getBestSellerMenu = async (req, res) => {
  try {
    const data = await getAllMenu({
=======
  }

  async deleteMenu(req, res) {
    const result = await this.menuService.deleteMenu(
      Number(req.params.id)
    );
    res.status(result.code).json(result);
  }

  async getBestSellerMenu(req, res) {
    const result = await this.menuService.getAllMenu({
>>>>>>> adjustment
      where: { is_terfavorit: true },
      include: { media: true },
    });

    res.status(200).json({ status: true, data: result.data });
  }
<<<<<<< HEAD
};

export {
  getMenu,
  getMenuDetail,
  addMenu,
  editMenu,
  deleteMenu,
  getBestSellerMenu,
};
=======
}
>>>>>>> adjustment
