// src/modules/controllers/media.controller.js

import {
  getAllMediaService,
  getMediaByIdService,
  getMediaByMenuService,
  createMediaService,
  updateMediaService,
  deleteMediaService
} from "../services/media.service.js";

// GET ALL MEDIA
const getMedia = async (req, res) => {
  const result = await getAllMediaService();
  res.status(result.code).json(result);
};

// GET MEDIA BY ID
const getMediaDetail = async (req, res) => {
  const result = await getMediaByIdService(Number(req.params.id));
  res.status(result.code).json(result);
};

// GET MEDIA BY MENU
const getMediaByMenu = async (req, res) => {
  const result = await getMediaByMenuService(Number(req.params.menuId));
  res.status(result.code).json(result);
};

// CREATE MEDIA (tanpa upload file)
const addMedia = async (req, res) => {
  const result = await createMediaService(req.body);
  res.status(result.code).json(result);
};

// UPDATE MEDIA
const editMedia = async (req, res) => {
  const result = await updateMediaService(Number(req.params.id), req.body);
  res.status(result.code).json(result);
};

// DELETE MEDIA
const deleteMedia = async (req, res) => {
  const result = await deleteMediaService(Number(req.params.id));
  res.status(result.code).json(result);
};

export {
  getMedia,
  getMediaDetail,
  getMediaByMenu,
  addMedia,
  editMedia,
  deleteMedia,
};
