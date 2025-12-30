import { customAlphabet } from "nanoid";
import voucherRepository from "../repositories/voucher.repository.js";

// generator kode voucher
const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 10);

// ===============================
// HELPER: HITUNG STATUS VOUCHER
// ===============================
function hitungStatus(tanggalMulai, tanggalSelesai) {
  const now = new Date();

  if (now < tanggalMulai) return "upcoming";
  if (now > tanggalSelesai) return "expired";
  return "active";
}

class VoucherService {
  // ===============================
  // GET ALL VOUCHER
  // ===============================
  async getAll() {
    const data = await voucherRepository.findAll();

    // mapping + hitung status
    return data.map((v) => ({
      ...v,
      status: hitungStatus(v.tanggal_mulai, v.tanggal_selesai),
      image: v.image || null,
    }));
  }

  // ===============================
  // GET DETAIL VOUCHER
  // ===============================
  async getDetail(id) {
    const data = await voucherRepository.findById(id);

    if (!data) {
      return { status: false, message: "Voucher tidak ditemukan" };
    }

    return {
      status: true,
      data: {
        ...data,
        status: hitungStatus(data.tanggal_mulai, data.tanggal_selesai),
        image: data.image || null,
      },
    };
  }

  // ===============================
  // CREATE VOUCHER
  // ===============================
  async create(body, file) {
    const kode = nanoid();

    const tanggal_mulai = new Date(body.tanggal_mulai);
    const tanggal_selesai = new Date(body.tanggal_selesai);

    const data = await voucherRepository.create({
      kode,
      deskripsi: body.deskripsi,
      diskon: Number(body.diskon),
      tanggal_mulai,
      tanggal_selesai,
      admin_id: body.admin_id ? Number(body.admin_id) : null,
      image: file ? `/uploads/voucher/${file.filename}` : null,
    });

    return {
      status: true,
      data: {
        ...data,
        status: hitungStatus(tanggal_mulai, tanggal_selesai),
      },
    };
  }

  // ===============================
  // UPDATE VOUCHER
  // ===============================
  async update(id, body, file) {
    const exist = await voucherRepository.findById(id);
    if (!exist) {
      return { status: false, message: "Voucher tidak ditemukan" };
    }

    const tanggal_mulai = new Date(body.tanggal_mulai);
    const tanggal_selesai = new Date(body.tanggal_selesai);

    const data = await voucherRepository.update(id, {
      deskripsi: body.deskripsi,
      diskon: Number(body.diskon),
      tanggal_mulai,
      tanggal_selesai,
      admin_id: body.admin_id ? Number(body.admin_id) : null,
      image: file ? `/uploads/voucher/${file.filename}` : exist.image,
    });

    return {
      status: true,
      data: {
        ...data,
        status: hitungStatus(tanggal_mulai, tanggal_selesai),
      },
    };
  }

  // ===============================
  // DELETE VOUCHER
  // ===============================
  async delete(id) {
    const exist = await voucherRepository.findById(id);
    if (!exist) {
      return { status: false, message: "Voucher tidak ditemukan" };
    }

    await voucherRepository.delete(id);
    return { status: true };
  }
}

export default new VoucherService();
