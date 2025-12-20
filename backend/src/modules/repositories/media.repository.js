// src/modules/repositories/media.repository.js

import prisma from "../../db/index.js";

const findAllMedia = async () => {
  return await prisma.media.findMany({
    include: { menu: true },
  });
};

const findMediaById = async (id) => {
  return await prisma.media.findUnique({
    where: { id: Number(id) },
  });
};

const findMediaByMenuId = async (menuId) => {
  return await prisma.media.findMany({
    where: { menu_id: Number(menuId) },
  });
};

const createMedia = async (data) => {
  return await prisma.media.create({
    data,
  });
};

const updateMedia = async (id, data) => {
  return await prisma.media.update({
    where: { id: Number(id) },
    data,
  });
};

const deleteMedia = async (id) => {
  return await prisma.media.delete({
    where: { id: Number(id) },
  });
};

export {
  findAllMedia,
  findMediaById,
  findMediaByMenuId,
  createMedia,
  updateMedia,
  deleteMedia,
};
