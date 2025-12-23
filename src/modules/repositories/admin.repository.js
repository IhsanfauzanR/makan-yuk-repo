import prisma from "../../db/index.js";

class AdminRepository {
    async findAll() {
        return await prisma.admin.findMany();
    }

    async findById(adminId) {
        return await prisma.admin.findUnique({
            where: { id: adminId },
        });
    }

    async create(adminData) {
        return await prisma.admin.create({
            data: {
                nama: adminData.nama,
                email: adminData.email,
                password: adminData.password,
            },
        });
    }

    async updateById(adminId, adminData) {
        return await prisma.admin.update({
            where: { id: adminId },
            data: {
                nama: adminData.nama,
                email: adminData.email,
                password: adminData.password,
            },
        });
    }

    async deleteById(adminId) {
        return await prisma.admin.delete({
            where: { id: adminId },
        });
    }
}

export default new AdminRepository();