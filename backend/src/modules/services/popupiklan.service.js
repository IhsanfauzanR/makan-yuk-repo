import popupRepo from "../repositories/popupiklan.repository.js";

class PopupIklanService {
    async getAll() {
        return popupRepo.findAll();
    }

    async getDetail(id) {
        const data = await popupRepo.findById(id);
        if (!data) {
            return { status: false, message: "Popup tidak ditemukan" };
        }
        return { status: true, data };
    }

    async create(body) {
        if (!body.judul || !body.gambar || !body.admin_id) {
            throw new Error("Data popup tidak lengkap");
        }

        const data = await popupRepo.create({
            judul: body.judul,
            gambar: body.gambar,
            admin_id: Number(body.admin_id),
        });

        return { status: true, data };
    }

    async update(id, body) {
        const exist = await popupRepo.findById(id);
        if (!exist) {
            return { status: false, message: "Popup tidak ditemukan" };
        }

        const data = await popupRepo.update(id, {
            judul: body.judul ? body.judul : exist.judul,
            gambar: body.gambar ? body.gambar : exist.gambar,
            admin_id: body.admin_id ? Number(body.admin_id) : exist.admin_id,
            status: body.status !== undefined ? body.status : exist.status,
        });


        return { status: true, data };
    }

    async delete(id) {
        const exist = await popupRepo.findById(id);
        if (!exist) {
            return { status: false, message: "Popup tidak ditemukan" };
        }

        await popupRepo.delete(id);
        return { status: true };
    }

    async toggleAktif(id, isAktif) {
        // validasi sederhana
        if (typeof isAktif !== "boolean") {
            throw new Error("isAktif harus boolean");
        }

        return popupRepo.toggleAktif(id, isAktif);
    }
}

export default new PopupIklanService();