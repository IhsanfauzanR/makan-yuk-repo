import adminRepository from "../repositories/admin.repository.js";

class AdminService {
    async getAll() {
        return await adminRepository.findAll();
    }

    async getById(adminId) {
        const admin = await adminRepository.findById(adminId);

        if (!admin) {
            throw new Error("id nya nggak ada bro!");
        }

        return admin;
    }

    async create(adminData) {
        if (!adminData.nama || !adminData.email || !adminData.password) {
            throw new Error("Data yang dimasukkan tidak lengkap!");
        }

        if (String(adminData.password).length !== 4) {
            throw new Error("password minimal 4 karakter brow!");
        }

        return await adminRepository.create(adminData);
    }

    async deleteById(adminId) {
        await this.getById(adminId);
        await adminRepository.deleteById(adminId);
    }
}

export default new AdminService();