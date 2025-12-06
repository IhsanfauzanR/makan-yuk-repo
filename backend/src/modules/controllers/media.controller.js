// src/modules/controllers/media.controller.js

import {
  getAllMediaService,
  getMediaByIdService,
  getMediaByMenuService,
  createMediaService,
  updateMediaService,
  deleteMediaService,
} from "../services/media.service.js";

import {
  findMediaByMenuId,
  updateMedia as repoUpdateMedia,
  createMedia as repoCreateMedia,
} from "../repositories/media.repository.js";

// admin & user can use GET
const getMedia = async (req, res) => {
  try {
    const result = await getAllMediaService();
    res.status(result.code).json(result);
  } catch (e) {
    res.status(500).json({ status: false, message: e.message });
  }
};

const getMediaDetail = async (req, res) => {
  try {
    const result = await getMediaByIdService(Number(req.params.id));
    res.status(result.code).json(result);
  } catch (e) {
    res.status(500).json({ status: false, message: e.message });
  }
};

const getMediaByMenu = async (req, res) => {
  try {
    const menuId = Number(req.params.menuId);
    const result = await getMediaByMenuService(menuId);
    res.status(result.code).json(result);
  } catch (e) {
    res.status(500).json({ status: false, message: e.message });
  }
};

// Create media (admin) — upload handled by multer
const addMedia = async (req, res) => {
  try {
    // file disimpan di uploads/media/<filename>
    const file = req.file;
    const fileUrl = file ? `/uploads/media/${file.filename}` : null;

    const menu_id = req.body.menu_id ? Number(req.body.menu_id) : null;
    const tipe = req.body.tipe ?? "gambar";

    if (!menu_id) {
      return res.status(400).json({ status: false, message: "menu_id wajib diisi" });
    }

    const result = await createMediaService({ menu_id, tipe, url: fileUrl });
    res.status(result.code).json(result);
  } catch (e) {
    res.status(400).json({ status: false, message: e.message });
  }
};

// Update media (admin)
const editMedia = async (req, res) => {
  try {
    const file = req.file;
    const fileUrl = file ? `/uploads/media/${file.filename}` : undefined; // undefined -> tidak ubah url

    const menu_id = req.body.menu_id ? Number(req.body.menu_id) : undefined;
    const tipe = req.body.tipe;

    const payload = {};
    if (menu_id !== undefined) payload.menu_id = menu_id;
    if (tipe !== undefined) payload.tipe = tipe;
    if (fileUrl !== undefined) payload.url = fileUrl;

    const result = await updateMediaService(Number(req.params.id), payload);
    res.status(result.code).json(result);
  } catch (e) {
    res.status(400).json({ status: false, message: e.message });
  }
};

// Delete media (admin)
const deleteMedia = async (req, res) => {
  try {
    const result = await deleteMediaService(Number(req.params.id));
    res.status(result.code).json(result);
  } catch (e) {
    res.status(400).json({ status: false, message: e.message });
  }
};

// This controller used by menu.admin.route for PATCH /admin/menu/:id/media
const uploadMenuMediaController = async (req, res) => {
  try {
    const menuId = Number(req.params.id);
    const file = req.file;
    if (!file) return res.status(400).json({ status: false, message: "File tidak ditemukan" });

    const fileUrl = `/uploads/menu/${file.filename}`;

    // cek media untuk menu ini (pakai repo langsung)
    const existing = await findMediaByMenuId(menuId);
    const first = existing && existing.length ? existing[0] : null;

    if (first) {
      const updated = await repoUpdateMedia(first.id, { url: fileUrl, tipe: "gambar" });
      return res.status(200).json({ status: true, code: 200, data: updated });
    } else {
      const created = await repoCreateMedia({ menu_id: menuId, url: fileUrl, tipe: "gambar" });
      return res.status(201).json({ status: true, code: 201, data: created });
    }
  } catch (e) {
    res.status(500).json({ status: false, message: e.message });
  }
};

export {
  getMedia,
  getMediaDetail,
  getMediaByMenu,
  addMedia,
  editMedia,
  deleteMedia,
  uploadMenuMediaController,
};