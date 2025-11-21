// Folder ini khusus buat ngatur query database

import prisma from "../../db/index.js";

// GET ALL
const findAllMenu = async () => {
  return await prisma.menu.findMany({
    include: {
      kategori: true,
      media: true,
      admin: true,
    },
  });
};

// GET BY ID
const findMenuById = async (menuId) => {
  return await prisma.menu.findUnique({
    where: { id: Number(menuId) },
    include: {
      kategori: true,
      media: true,
      admin: true,
    },
  });
};

// CREATE MENU
const createMenu = async (menuData) => {
  const dataToCreate = {
    nama_menu: menuData.nama_menu,
    deskripsi: menuData.deskripsi,
    harga: menuData.harga,
    is_terfavorit: menuData.is_terfavorit ?? false,
    admin_id: menuData.admin_id ? Number(menuData.admin_id) : null,
    kategori_id: menuData.kategori_id ? Number(menuData.kategori_id) : null,
  };

  // Jika upload foto
  if (menuData.foto) {
    dataToCreate.media = {
      create: {
        url: `/uploads/menu/${menuData.foto}`,
        tipe: "gambar",
      },
    };
  }

  return await prisma.menu.create({
    data: dataToCreate,
    include: { media: true },
  });
};

// UPDATE MENU
const updateMenu = async (menuId, menuData) => {
  const updateData = {
    nama_menu: menuData.nama_menu,
    deskripsi: menuData.deskripsi,
    harga: menuData.harga,
    is_terfavorit: menuData.is_terfavorit,
    admin_id: menuData.admin_id ? Number(menuData.admin_id) : undefined,
    kategori_id: menuData.kategori_id ? Number(menuData.kategori_id) : undefined,
  };

  // Update menu utamanya dulu
  await prisma.menu.update({
    where: { id: Number(menuId) },
    data: updateData,
  });

  // Jika ada foto baru → update media
  if (menuData.foto) {
    const existingMedia = await prisma.media.findFirst({
      where: { menu_id: Number(menuId) },
    });

    if (existingMedia) {
      // UPDATE media
      await prisma.media.update({
        where: { id: existingMedia.id },
        data: {
          url: `/uploads/menu/${menuData.foto}`,
        },
      });
    } else {
      // MEDIA belum ada → buat baru
      await prisma.media.create({
        data: {
          menu_id: Number(menuId),
          url: `/uploads/menu/${menuData.foto}`,
          tipe: "gambar",
        },
      });
    }
  }

  // Return data terbaru
  return await prisma.menu.findUnique({
    where: { id: Number(menuId) },
    include: { media: true, kategori: true, admin: true },
  });
};

// DELETE MENU
const deleteMenu = async (menuId) => {
  await prisma.media.deleteMany({
    where: { menu_id: Number(menuId) },
  });

  return await prisma.menu.delete({
    where: { id: Number(menuId) },
  });
};

export {
  findAllMenu,
  findMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
};
