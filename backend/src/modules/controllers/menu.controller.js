import MenuService from "../services/menu.service.js";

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
  }

  async deleteMenu(req, res) {
    const result = await this.menuService.deleteMenu(
      Number(req.params.id)
    );
    res.status(result.code).json(result);
  }

  async getBestSellerMenu(req, res) {
    const result = await this.menuService.getAllMenu({
      where: { is_terfavorit: true },
      include: { media: true },
    });

    res.status(200).json({ status: true, data: result.data });
  }
}
