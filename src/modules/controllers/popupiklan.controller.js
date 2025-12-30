// src/modules/controllers/popupiklan.controller.js
import {
    getAllPopupService,
    getPopupDetailService,
    createPopupService,
    updatePopupService,
    deletePopupService,
} from "../services/popupiklan.service.js";

export const getPopup = async(req, res) => {
    try {
        const data = await getAllPopupService();
        res.json({ status: true, data });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const getPopupDetail = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await getPopupDetailService(id);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

export const addPopup = async(req, res) => {
    try {
        const data = req.body
        const result = await createPopupService(data);

        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ status: false, message: error.message });
    }
};

export const editPopup = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await updatePopupService(id, req.body);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(400).json({ status: false, message: error.message });
    }
};

export const removePopup = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await deletePopupService(id);

        if (!result.status) {
            return res.status(404).json(result);
        }

        res.json({ status: true, message: "Popup berhasil dihapus" });
    } catch (error) {
        res.status(400).json({ status: false, message: error.message });
    }
};