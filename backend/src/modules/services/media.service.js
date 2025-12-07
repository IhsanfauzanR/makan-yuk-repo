//  src/modules/services/media.service.js
import {
  findAllMedia,
  findMediaById,
  findMediaByMenuId,
  createMedia,
  updateMedia,
  deleteMedia
} from "../repositories/media.repository.js";

const getAllMediaService = async () => ({
  status: true,
  code: 200,
  data: await findAllMedia(),
});

const getMediaByIdService = async (id) => {
  const media = await findMediaById(id);
  if (!media) return { status: false, code: 404, message: "Media tidak ditemukan" };

  return { status: true, code: 200, data: media };
};

const getMediaByMenuService = async (menuId) => ({
  status: true,
  code: 200,
  data: await findMediaByMenuId(menuId),
});

const createMediaService = async ({ menu_id, url, tipe }) => {
  if (!menu_id) return { status: false, code: 400, message: "menu_id wajib diisi" };
  if (!url) return { status: false, code: 400, message: "url wajib diisi" };

  return {
    status: true,
    code: 201,
    data: await createMedia({ menu_id: Number(menu_id), url, tipe: tipe ?? "gambar" }),
  };
};

const updateMediaService = async (id, payload) => {
  const exist = await findMediaById(id);
  if (!exist) return { status: false, code: 404, message: "Media tidak ditemukan" };

  return {
    status: true,
    code: 200,
    data: await updateMedia(id, {
      menu_id: payload.menu_id ?? exist.menu_id,
      url: payload.url ?? exist.url,
      tipe: payload.tipe ?? exist.tipe,
    }),
  };
};

const deleteMediaService = async (id) => {
  const exist = await findMediaById(id);
  if (!exist) return { status: false, code: 404, message: "Media tidak ditemukan" };

  await deleteMedia(id);

  return { status: true, code: 200, message: "Media berhasil dihapus" };
};

export {
  getAllMediaService,
  getMediaByIdService,
  getMediaByMenuService,
  createMediaService,
  updateMediaService,
  deleteMediaService,
};
