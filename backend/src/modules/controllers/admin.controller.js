// Folder ini fokus terhadap req & send

import { getAdminByIdService, getAllAdminService } from "../services/admin.sevice.js";

const getAllAdminController = async (req, res) => {
  const admin = await getAllAdminService();

  res.status(200).send(admin);
};

const getAdminByIdController = async (req, res) => {
  try {
    const adminId = parseInt(req.params.adminId);
    const admin = await getAdminByIdService(adminId)

    res.status(200).send(admin)
  } catch (error) {
    res.status(404).send({
        message: error.message
    })
  }
};

export { getAllAdminController, getAdminByIdController };
