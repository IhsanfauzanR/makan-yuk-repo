export function requireAdminAuth() {
    const token = localStorage.getItem("adminToken");

    if (!token) {
        window.location.href = "/public/admin/login.html";
        return;
    }

    // Token ada → lanjutkan halaman
}
