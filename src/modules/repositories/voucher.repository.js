// src/modules/repositories/voucher.repository.js

import prisma from "../../../prisma/index.js";

// GET all voucher
export const findAllVoucher = async() => {
    return await prisma.voucher.findMany();
};

// GET detail voucher by ID
export const findVoucherById = async(id) => {
    return await prisma.voucher.findUnique({
        where: { id },
    });
};

// CREATE new voucher
export const createVoucher = async(data) => {
    return await prisma.voucher.create({
        data,
    });
};

// UPDATE voucher
export const updateVoucher = async(id, data) => {
    return await prisma.voucher.update({
        where: { id },
        data,
    });
};

// DELETE voucher
export const deleteVoucher = async(id) => {
    return await prisma.voucher.delete({
        where: { id },
    });
};