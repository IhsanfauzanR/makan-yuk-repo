import prisma from "../../db/index.js";
import fs from "fs";

const MENU_PATH = "uploads/menu/";

<<<<<<< HEAD
const findAllMenu = async (options = {}) => {
  return await prisma.menu.findMany({
    include: {
      kategori: true,
      media: true,
      admin: true,
    },
    ...options, // ⬅️ INI KUNCI
  });
};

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

const createMenu = async (data) => {
  return await prisma.menu.create({
    data: {
      nama_menu: data.nama_menu,
      deskripsi: data.deskripsi,
      harga: Number(data.harga),
      is_terfavorit: Boolean(data.is_terfavorit), // ⬅️ FIX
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

const updateMenu = async (id, data) => {
  const menuId = Number(id);

  await prisma.menu.update({
    where: { id: menuId },
    data: {
      nama_menu: data.nama_menu,
      deskripsi: data.deskripsi,
      harga: Number(data.harga),
      is_terfavorit: Boolean(data.is_terfavorit), // ⬅️ FIX
      admin_id: data.admin_id,
      kategori_id: Number(data.kategori_id),
    },
  });
=======
export default class MenuRepository {
  async findAllMenu(options = {}) {
    return prisma.menu.findMany({
      include: {
        kategori: true,
        media: true,
        admin: true,
      },
      ...options,
    });
  }

  async findByIdMenu(id) {
    return prisma.menu.findUnique({
      where: { id: Number(id) },
      include: {
        kategori: true,
        media: true,
        admin: true,
      },
    });
  }

  async createMenu(data) {
    return prisma.menu.create({
      data: {
        nama_menu: data.nama_menu,
        deskripsi: data.deskripsi,
        harga: Number(data.harga),
        is_terfavorit: Boolean(data.is_terfavorit),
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
  }

  async updateMenu(id, data) {
    const menuId = Number(id);

    await prisma.menu.update({
      where: { id: menuId },
      data: {
        nama_menu: data.nama_menu,
        deskripsi: data.deskripsi,
        harga: Number(data.harga),
        is_terfavorit: Boolean(data.is_terfavorit),
        admin_id: data.admin_id,
        kategori_id: Number(data.kategori_id),
      },
    });
>>>>>>> adjustment

    if (data.foto) {
      const old = await prisma.media.findFirst({
        where: { menu_id: menuId },
      });

      if (old) {
        const oldPath = MENU_PATH + old.url.replace("/uploads/menu/", "");
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);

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

    return this.findByIdMenu(menuId);
  }

  async deleteMenu(id) {
    const menuId = Number(id);

    const mediaList = await prisma.media.findMany({
      where: { menu_id: menuId },
    });

    mediaList.forEach((m) => {
      const filePath =
        MENU_PATH + m.url.replace("/uploads/menu/", "");
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    });

<<<<<<< HEAD
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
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

const deleteMenu = async (id) => {
  const menuId = Number(id);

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

export {
  findAllMenu,
  findMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
};
=======
    await prisma.media.deleteMany({ where: { menu_id: menuId } });
    return prisma.menu.delete({ where: { id: menuId } });
  }
}
>>>>>>> adjustment
