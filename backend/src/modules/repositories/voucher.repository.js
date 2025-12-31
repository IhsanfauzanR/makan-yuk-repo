import prisma from "../../db/index.js";

class VoucherRepository {
    findAll() {
        return prisma.voucher.findMany();
    }

    findById(id) {
        return prisma.voucher.findUnique({
            where: { id },
        });
    }

    create(data) {
        return prisma.voucher.create({ data });
    }

    update(id, data) {
        return prisma.voucher.update({
            where: { id },
            data,
        });
    }

    delete(id) {
        return prisma.voucher.delete({
            where: { id },
        });
    }
}

export default new VoucherRepository();
