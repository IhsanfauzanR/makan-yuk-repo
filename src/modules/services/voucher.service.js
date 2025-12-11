import { customAlphabet } from "nanoid";
import {
    findAllVoucher,
    findVoucherById,
    createVoucher,
    updateVoucher,
    deleteVoucher,
} from "../repositories/voucher.repository.js";

const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 10);

export const getAllVoucherService = async() => {
    return await findAllVoucher();
};

export const getVoucherDetailService = async(id) => {
    const data = await findVoucherById(id);

    if (!data) {
        return { status: false, message: "Voucher tidak ditemukan" };
    }

    return { status: true, data };
};

export const createVoucherService = async(body) => {
    const kode = nanoid();

    const data = await createVoucher({
        kode,
        deskripsi: body.deskripsi,
        diskon: Number(body.diskon),
        tanggal_mulai: new Date(body.tanggal_mulai),
        tanggal_selesai: new Date(body.tanggal_selesai),
        admin_id: body.admin_id ? Number(body.admin_id) : null,
    });

    return { status: true, data };
};

export const updateVoucherService = async(id, body) => {
    const exist = await findVoucherById(id);
    if (!exist) {
        return { status: false, message: "Voucher tidak ditemukan" };
    }

    const data = await updateVoucher(id, {
        deskripsi: body.deskripsi,
        diskon: Number(body.diskon),
        tanggal_mulai: new Date(body.tanggal_mulai),
        tanggal_selesai: new Date(body.tanggal_selesai),
        admin_id: body.admin_id ? Number(body.admin_id) : null,
    });

    return { status: true, data };
};

export const deleteVoucherService = async(id) => {
    const exist = await findVoucherById(id);
    if (!exist) {
        return { status: false, message: "Voucher tidak ditemukan" };
    }

    await deleteVoucher(id);
    return { status: true };
};