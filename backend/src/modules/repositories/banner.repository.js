import prisma from "../../db/index.js";

const findAllBanner = async () => {
  const banners = await prisma.banner.findMany({
    orderBy: { created_at: "desc" },
  });
  return banners;
};

const findBannerById = async (bannerId) => {
  const banner = await prisma.banner.findUnique({
    where: { id: bannerId },
  });
  return banner;
};

const findActiveBanner = async () => {
  const banners = await prisma.banner.findMany({
    where: { isAktif: true },
    orderBy: { created_at: "desc" },
  });
  return banners;
};

const createBanner = async (bannerData) => {
  const banner = await prisma.banner.create({
    data: {
      judul: bannerData.judul,
      gambar: bannerData.gambar,
      tautan: bannerData.tautan ?? null,
      isAktif: bannerData.isAktif ?? false,
      admin_id: bannerData.adminId ?? null,
    },
  });

  return banner;
};

const updateBannerById = async (bannerId, bannerData) => {
  const banner = await prisma.banner.update({
    where: { id: bannerId },
    data: {
      judul: bannerData.judul,
      gambar: bannerData.gambar,
      tautan: bannerData.tautan,
      isAktif: bannerData.isAktif,
      admin_id: bannerData.adminId ?? undefined,
    },
  });

  return banner;
};

const deleteBannerById = async (bannerId) => {
  await prisma.banner.delete({
    where: { id: bannerId },
  });
};

export {
  findAllBanner,
  findBannerById,
  findActiveBanner,
  createBanner,
  updateBannerById,
  deleteBannerById,
};
