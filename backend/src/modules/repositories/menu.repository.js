// src/modules/repositories/menu.repository.js

import fs from "fs";
import path from "path";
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
const updateMenu = async (menuId, menuData) => {
  // Update data menu utama
  await prisma.menu.update({
    where: { id: Number(menuId) },
    data: {
      nama_menu: menuData.nama_menu,
      deskripsi: menuData.deskripsi,
      harga: menuData.harga,
      is_terfavorit: menuData.is_terfavorit,
      admin_id: menuData.admin_id ? Number(menuData.admin_id) : undefined,
      kategori_id: menuData.kategori_id ? Number(menuData.kategori_id) : undefined,
    },
  });

  // Jika ada foto baru
  if (menuData.foto) {
    const existingMedia = await prisma.media.findFirst({
      where: { menu_id: Number(menuId) },
    });

    if (existingMedia) {
      // HAPUS FILE LAMA dari folder uploads/menu
      const oldFilePath = path.join(
        "uploads/menu",
        path.basename(existingMedia.url)
      );

      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath); // hapus fisik file
      }

      // UPDATE media dengan foto baru
      await prisma.media.update({
        where: { id: existingMedia.id },
        data: {
          url: `/uploads/menu/${menuData.foto}`,
        },
      });
    } else {
      // Jika belum punya media, buat baru
      await prisma.media.create({
        data: {
          menu_id: Number(menuId),
          url: `/uploads/menu/${menuData.foto}`,
          tipe: "gambar",
        },
      });
    }
  }

  return await prisma.menu.findUnique({
    where: { id: Number(menuId) },
    include: { media: true, kategori: true, admin: true },
  });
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
