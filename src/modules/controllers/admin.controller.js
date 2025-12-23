import adminService from "../services/admin.service.js";

class AdminController {
    async getAll(req, res) {
        const admin = await adminService.getAll();
        res.status(200).send(admin);
    }

    async getById(req, res) {
        try {
            const adminId = Number(req.params.adminId);
            const admin = await adminService.getById(adminId);

            res.status(200).send(admin);
        } catch (error) {
            res.status(404).send({ message: error.message });
        }
    }

    async create(req, res) {
        try {
            const admin = await adminService.create(req.body);

            res.status(201).send({
                message: "create data succes brow!",
                data: admin,
            });
        } catch (error) {
            res.status(400).send({ message: error.message });
        }
    }

    async delete(req, res) {
        try {
            const adminId = Number(req.params.adminId);
            await adminService.deleteById(adminId);

            res.status(200).send({
                message: "data berhasil dihapus brow!",
            });
        } catch (error) {
            res.status(404).send({ message: error.message });
        }
    }
}

export default new AdminController();