import prisma from "../../db/index.js";

class PopupIklanRepository {
    findAll() {
        return prisma.popup_iklan.findMany({
            include: { admin: true },
        });
    }

    findById(id) {
        return prisma.popup_iklan.findUnique({
            where: { id },
            include: { admin: true },
        });
    }

    create(data) {
        return prisma.popup_iklan.create({ data });
    }

    update(id, data) {
        return prisma.popup_iklan.update({
            where: { id },
            data,
        });
    }

    delete(id) {
        return prisma.popup_iklan.delete({
            where: { id },
        });
    }

    async toggleAktif(id, isAktif) {
        const popup = await prisma.popup_iklan.findUnique({
            where: { id: Number(id) }
        });

        if (!popup) {
            throw new Error("Popup tidak ditemukan");
        }

        return prisma.popup_iklan.update({
            where: { id: Number(id) },
            data: { isAktif }
        });
    }

}

export default new PopupIklanRepository();