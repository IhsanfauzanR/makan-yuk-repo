import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),

        // user pages
        user_home: resolve(__dirname, "public/user/home_page.html"),
        user_menu: resolve(__dirname, "public/user/menu_page.html"),
        user_about: resolve(__dirname, "public/user/public_about_us_page.html"),
        user_voucher: resolve(__dirname, "public/user/public_voucher_page.html"),

        // admin pages
        admin_login: resolve(__dirname, "public/admin/login.html"),
        admin_dashboard: resolve(__dirname, "public/admin/admin_dashboard.html"),
        admin_banner: resolve(__dirname, "public/admin/kelola_banner.html"),
        admin_kategori: resolve(__dirname, "public/admin/kelola_kategori.html"),
        admin_minuman: resolve(__dirname, "public/admin/kelola_minuman.html"),
        admin_qr: resolve(__dirname, "public/admin/kelola_qr_code.html"),
        admin_voucher: resolve(__dirname, "public/admin/kelola_voucher.html"),
        admin_profil: resolve(__dirname, "public/admin/ProfilAdmin.html"),
      },
    },
  },
});
