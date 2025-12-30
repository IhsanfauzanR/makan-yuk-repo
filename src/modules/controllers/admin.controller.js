// Folder ini khusus buat req & send

import {
    createAdminService,
    deleteAdminByIdService,
    getAdminByIdService,
    getAllAdminService,
} from "../services/admin.service.js";

const getAllAdminController = async(req, res) => {
    const admin = await getAllAdminService();

    res.status(200).send(admin);
};

const getAdminByIdController = async(req, res) => {
    try {
        const adminId = parseInt(req.params.adminId);
        const admin = await getAdminByIdService(adminId);

        res.status(200).send(admin);
    } catch (error) {
        res.status(404).send({
            message: error.message,
        });
    }
};

const createAdminController = async(req, res) => {
    try {
        const adminData = req.body;
        const admin = await createAdminService(adminData);

        res.status(202).send({
            message: "create data succes brow!",
            data: admin,
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
        });
    }
};

const deleteAdminByIdController = async(req, res) => {
    try {
        const adminId = parseInt(req.params.adminId);
        await deleteAdminByIdService(adminId);

        res.status(200).send({
            message: "data berhasil dihapus brow!",
        });
    } catch (error) {
        res.status(404).send({
            message: error.message,
        });
    }
};

export {
    getAllAdminController,
    getAdminByIdController,
    createAdminController,
    deleteAdminByIdController,
};