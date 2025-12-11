// src/modules/repositories/popupiklan.repository.js
import prisma from "../../db/index.js";

export const findAllPopup = async() => {
    return await prisma.popup_iklan.findMany({
        include: {
            admin: true
        }
    });
};

export const findPopupById = async(id) => {
    return await prisma.popup_iklan.findUnique({
        where: { id },
        include: {
            admin: true
        }
    });
};

export const createPopup = async(data) => {
    const popup = await prisma.popup_iklan.create({
        data: {
            judul: data.judul,
            gambar: data.gambar,
            admin_id: data.adminId
        }
    });

    return popup
};

export const updatePopup = async(id, data) => {
    return await prisma.popup_iklan.update({
        where: { id },
        data,
    });
};

export const deletePopup = async(id) => {
    return await prisma.popup_iklan.delete({
        where: { id },
    });
};