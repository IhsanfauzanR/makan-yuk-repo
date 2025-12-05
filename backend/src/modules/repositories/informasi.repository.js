import prisma from "../../db/index.js";

const findInformasi = async () => {
  return await prisma.informasi_restoran.findFirst();
};

const createInformasiDefault = async () => {
  return await prisma.informasi_restoran.create({
    data: {
      logo: null,
      fav_icon: null,
      jam_buka: "",
      visi: "",
      misi: "",
      latar_belakang: null,
      admin_id: null,
    },
  });
};

const updateInformasi = async (data) => {
  return await prisma.informasi_restoran.update({
    where: { id: 1 },
    data,
  });
};

export {
  findInformasi,
  createInformasiDefault,
  updateInformasi,
};
