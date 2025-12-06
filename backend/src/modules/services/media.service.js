//  src/modules/services/media.service.js

import { findAllMedia, findMediaById, findMediaByMenuId, createMedia, updateMedia, deleteMedia } from "../repositories/media.repository.js";

const getAllMediaService = async () => {
  const data = await findAllMedia();
  return { status: true, code: 200, data };
};

const getMediaByIdService = async (id) => {
  const media = await findMediaById(id);
  if (!media) return { status: false, code: 404, message: "Media tidak ditemukan" };
  return { status: true, code: 200, data: media };
};

const getMediaByMenuService = async (menuId) => {
  const media = await findMediaByMenuId(menuId);
  return { status: true, code: 200, data: media };
};

const createMediaService = async (payload) => {
  const { menu_id, url, tipe } = payload;
  if (!menu_id) return { status: false, code: 400, message: "menu_id wajib diisi" };
  if (!url) return { status: false, code: 400, message: "File wajib diupload" };

  const newMedia = await createMedia({ menu_id: Number(menu_id), url, tipe: tipe ?? "gambar" });
  return { status: true, code: 201, data: newMedia };
};

const updateMediaService = async (id, payload) => {
  const exist = await findMediaById(id);
  if (!exist) return { status: false, code: 404, message: "Media tidak ditemukan" };

  const updated = await updateMedia(id, { menu_id: payload.menu_id ? Number(payload.menu_id) : exist.menu_id, url: payload.url ?? exist.url, tipe: payload.tipe ?? exist.tipe });
  return { status: true, code: 200, data: updated };
};

const deleteMediaService = async (id) => {
  const exist = await findMediaById(id);
  if (!exist) return { status: false, code: 404, message: "Media tidak ditemukan" };
  await deleteMedia(id);
  return { status: true, code: 200, message: "Media berhasil dihapus" };
};

export { getAllMediaService, getMediaByIdService, getMediaByMenuService, createMediaService, updateMediaService, deleteMediaService };
