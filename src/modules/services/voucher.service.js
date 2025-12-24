import { customAlphabet } from "nanoid";
import voucherRepository from "../repositories/voucher.repository.js";

const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 10);

class VoucherService {
    async getAll() {
        return await voucherRepository.findAll();
    }

    async getDetail(id) {
        const data = await voucherRepository.findById(id);

        if (!data) {
            return { status: false, message: "Voucher tidak ditemukan" };
        }

        return { status: true, data };
    }

    async create(body) {
        const kode = nanoid();

        const data = await voucherRepository.create({
            kode,
            deskripsi: body.deskripsi,
            diskon: Number(body.diskon),
            tanggal_mulai: new Date(body.tanggal_mulai),
            tanggal_selesai: new Date(body.tanggal_selesai),
            admin_id: body.admin_id ? Number(body.admin_id) : null,
        });

        return { status: true, data };
    }

    async update(id, body) {
        const exist = await voucherRepository.findById(id);
        if (!exist) {
            return { status: false, message: "Voucher tidak ditemukan" };
        }

        const data = await voucherRepository.update(id, {
            deskripsi: body.deskripsi,
            diskon: Number(body.diskon),
            tanggal_mulai: new Date(body.tanggal_mulai),
            tanggal_selesai: new Date(body.tanggal_selesai),
            admin_id: body.admin_id ? Number(body.admin_id) : null,
        });

        return { status: true, data };
    }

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