// src/modules/repositories/menu.repository.js
import prisma from "../../db/index.js";

// GET ALL MENU
const findAllMenu = async () => {
  return await prisma.menu.findMany({
    include: {
      kategori: true,
      media: true,
      admin: true,
    },
  });
};

// GET MENU BY ID
const findMenuById = async (id) => {
  return await prisma.menu.findUnique({
    where: { id: Number(id) },
    include: {
      kategori: true,
      media: true,
      admin: true,
    },
  });
};

// CREATE MENU + MEDIA OTOMATIS
const createMenu = async (data) => {
  return await prisma.menu.create({
    data: {
      nama_menu: data.nama_menu,
      deskripsi: data.deskripsi,
      harga: Number(data.harga),
      is_terfavorit: data.is_terfavorit === "true",
      admin_id: data.admin_id,
      kategori_id: Number(data.kategori_id),

      media: data.foto
        ? {
            create: {
              url: `/uploads/menu/${data.foto}`,
              tipe: "gambar",
            },
          }
        : undefined,
    },
    include: { media: true },
  });
};

// UPDATE MENU + HANDLE MEDIA
const updateMenu = async (id, data) => {
  const menuId = Number(id);

  await prisma.menu.update({
    where: { id: menuId },
    data: {
      nama_menu: data.nama_menu,
      deskripsi: data.deskripsi,
      harga: Number(data.harga),
      is_terfavorit: data.is_terfavorit === "true",
      admin_id: data.admin_id,
      kategori_id: Number(data.kategori_id),
    },
  });

  // Jika ada gambar baru
  if (data.foto) {
    const existingMedia = await prisma.media.findFirst({
      where: { menu_id: menuId },
    });

    if (existingMedia) {
      await prisma.media.update({
        where: { id: existingMedia.id },
        data: {
          url: `/uploads/menu/${data.foto}`,
        },
      });
    } else {
      await prisma.media.create({
        data: {
          menu_id: menuId,
          url: `/uploads/menu/${data.foto}`,
          tipe: "gambar",
        },
      });
    }
  }

  return await findMenuById(menuId);
};

// DELETE MENU + MEDIA
const deleteMenu = async (id) => {
  const menuId = Number(id);

  await prisma.media.deleteMany({ where: { menu_id: menuId } });

  return await prisma.menu.delete({
    where: { id: menuId },
  });
};

export { findAllMenu, findMenuById, createMenu, updateMenu, deleteMenu };
