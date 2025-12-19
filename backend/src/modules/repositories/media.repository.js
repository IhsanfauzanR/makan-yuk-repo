// src/modules/repositories/media.repository.js

import prisma from "../../db/index.js";

export default class MediaRepository {
  async findAll() {
    return prisma.media.findMany({
      include: { menu: true },
    });
  }

  async findById(id) {
    return prisma.media.findUnique({
      where: { id: Number(id) },
    });
  }

  async findByMenuId(menuId) {
    return prisma.media.findMany({
      where: { menu_id: Number(menuId) },
    });
  }

  async create(data) {
    return prisma.media.create({
      data,
    });
  }

  async update(id, data) {
    return prisma.media.update({
      where: { id: Number(id) },
      data,
    });
  }

  async delete(id) {
    return prisma.media.delete({
      where: { id: Number(id) },
    });
  }
}