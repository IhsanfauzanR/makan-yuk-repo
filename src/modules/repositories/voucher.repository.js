import prisma from "../../db/index.js";

export const findAllVoucher = () => {
    return prisma.voucher.findMany();
};

export const findVoucherById = (id) => {
    return prisma.voucher.findUnique({
        where: { id },
    });
};

export const createVoucher = (data) => {
    return prisma.voucher.create({ data });
};

export const updateVoucher = (id, data) => {
    return prisma.voucher.update({
        where: { id },
        data,
    });
};

export const deleteVoucher = (id) => {
    return prisma.voucher.delete({
        where: { id },
    });
};