// src/modules/repositories/popupiklan.repository.js

import prisma from "../../db/index.js";

export default class PopupIklanRepository {

  // ambil semua popup iklan (admin)
  async findAllPopupIklan() {
    return prisma.popup_iklan.findMany({
      orderBy: { created_at: "desc" },
    });
  }

  // ambil popup iklan by id
  async findByIdPopupIklan(id) {
    return prisma.popup_iklan.findUnique({
      where: { id: Number(id) },
    });
  }

  // ambil popup iklan yang aktif (public)
  async findActivePopupIklan() {
    return prisma.popup_iklan.findFirst({
      where: { isAktif: true },
      orderBy: { created_at: "desc" },
    });
  }

  // create popup iklan
  async createPopupIklan(data) {
    return prisma.popup_iklan.create({
      data: {
        judul: data.judul,
        deskripsi: data.deskripsi ?? null,
        gambar: data.gambar,
        isAktif: data.isAktif ?? false,
        admin_id: data.adminId ?? null,
      },
    });
  }

  // update popup iklan
  async updatePopupIklan(id, data) {
    return prisma.popup_iklan.update({
      where: { id: Number(id) },
      data,
    });
  }

  // hapus popup iklan
  async deletePopupIklan(id) {
    return prisma.popup_iklan.delete({
      where: { id: Number(id) },
    });
  }

  // NONAKTIFKAN SEMUA popup iklan
  async deactivateAllPopupIklan() {
    return prisma.popup_iklan.updateMany({
      where: { isAktif: true },
      data: { isAktif: false },
    });
  }

  // NONAKTIFKAN semua popup iklan KECUALI satu id
  async deactivateAllPopupIklanExcept(id) {
    return prisma.popup_iklan.updateMany({
      where: {
        isAktif: true,
        NOT: { id: Number(id) },
      },
      data: { isAktif: false },
    });
  }
}
