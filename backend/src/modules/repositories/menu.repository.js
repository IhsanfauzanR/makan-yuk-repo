// src/modules/repositories/menu.repository.js

import prisma from "../../db/index.js";
import fs from "fs";

const MENU_PATH = "uploads/menu/";

// ========== GET ALL ==========
const findAllMenu = async () => {
  return await prisma.menu.findMany({
    include: { kategori: true, media: true, admin: true },
  });
};

// ========== GET BY ID ==========
const findMenuById = async (id) => {
  return await prisma.menu.findUnique({
    where: { id: Number(id) },
    include: { kategori: true, media: true, admin: true },
  });
};

// ========== CREATE MENU ==========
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

// ========== UPDATE MENU ==========
const updateMenu = async (id, data) => {
  const menuId = Number(id);

  // UPDATE TEXT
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

  // UPDATE FOTO
  if (data.foto) {
    const old = await prisma.media.findFirst({
      where: { menu_id: menuId },
    });

    if (old) {
      const oldFile = old.url.replace("/uploads/menu/", "");
      const oldPath = MENU_PATH + oldFile;

      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath); // HAPUS FILE LAMA
      }

      await prisma.media.update({
        where: { id: old.id },
        data: {
          url: `/uploads/menu/${data.foto}`,
          tipe: "gambar",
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

// ========== DELETE MENU ==========
const deleteMenu = async (id) => {
  const menuId = Number(id);

  // hapus media + file
  const mediaList = await prisma.media.findMany({
    where: { menu_id: menuId },
  });

  mediaList.forEach((item) => {
    const file = item.url.replace("/uploads/menu/", "");
    const filePath = MENU_PATH + file;

    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  });

  await prisma.media.deleteMany({ where: { menu_id: menuId } });

  return await prisma.menu.delete({ where: { id: menuId } });
};

export { findAllMenu, findMenuById, createMenu, updateMenu, deleteMenu };
