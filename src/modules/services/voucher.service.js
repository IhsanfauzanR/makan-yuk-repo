import prisma from "../../prisma/index.js";
import { customAlphabet } from "nanoid";

const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSUTVWXYZ0123456789", 10);

// GET ALL
export const getAllVoucherService = async() => {
    return await prisma.voucher.findMany();
};

// GET DETAIL
export const getVoucherDetailService = async(id) => {
    return await prisma.voucher.findUnique({ where: { id } });
};

// CREATE
export const createVoucherService = async(body) => {
    const kode = nanoid(); // generate kode unik

    const data = await prisma.voucher.create({
        data: {
            kode: kode,
            deskripsi: body.deskripsi,
            diskon: body.diskon,
            tanggal_mulai: new Date(body.tanggal_mulai),
            tanggal_selesai: new Date(body.tanggal_selesai),
        },
    });

    return data;
};

// UPDATE
export const updateVoucherService = async(id, body) => {
    const data = await prisma.voucher.update({
        where: { id },
        data: {
            deskripsi: body.deskripsi,
            diskon: body.diskon,
            tanggal_mulai: new Date(body.tanggal_mulai),
            tanggal_selesai: new Date(body.tanggal_selesai),
        },
    });

    return data;
};

// DELETE
export const deleteVoucherService = async(id) => {
    return await prisma.voucher.delete({ where: { id } });
};