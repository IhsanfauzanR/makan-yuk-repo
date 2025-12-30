// src/modules/services/popupiklan.service.js
import {
    findAllPopup,
    findPopupById,
    createPopup,
    updatePopup,
    deletePopup,
} from "../repositories/popupiklan.repository.js";

export const getAllPopupService = async() => {
    return await findAllPopup();
};

export const getPopupDetailService = async(id) => {
    const data = await findPopupById(id);

    if (!data) {
        return { status: false, message: "Popup tidak ditemukan" };
    }

    return { status: true, data };
};

export const createPopupService = async(data) => {
    if (!data.judul || !data.gambar || !data.adminId) {
        throw new Error("data yang dimasukkan tidak lengkap")
    }

    const popup = await createPopup(data)

    return popup
};

export const updatePopupService = async(id, body) => {
    const exist = await findPopupById(id);
    if (!exist) {
        return { status: false, message: "Popup tidak ditemukan" };
    }

    const data = await updatePopup(id, {
        judul: body.judul,
        admin_id: body.adminId,
        gambar: body.gambar,
        status: body.status ? Boolean(body.status) : exist.status,
    });

    return { status: true, data };
};

export const deletePopupService = async(id) => {
    const exist = await findPopupById(id);
    if (!exist) {
        return { status: false, message: "Popup tidak ditemukan" };
    }

    await deletePopup(id);
    return { status: true };
};