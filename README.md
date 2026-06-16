# MakanYuk

Web-based restaurant information system. Customers scan a QR code at their table to browse the menu, check active vouchers, view promotions, and read restaurant info — no app download required. The admin panel handles all content management from one place, including generating the QR codes themselves.

---

## Features

### Customer side (public, no login)
- Browse the full menu by category, complete with photos and videos
- Check available discount vouchers
- View restaurant info — opening hours, background, and more
- See active banners and promotional popups

### Admin side
- Secure login with JWT authentication
- Full CRUD for menu items, categories, and media (photos/videos)
- Manage banners, popup ads, and discount vouchers
- Update restaurant information (logo, favicon, opening hours, vision, mission)
- Generate and manage QR codes per table
- Update admin profile

---

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js v5, Prisma ORM |
| Database | MySQL |
| Auth | JWT (admin only) |
| File uploads | Multer |
| Frontend | Vanilla JavaScript (ES6 modules) |
| Styling | Tailwind CSS v4 |
| Build tool | Vite |

---

## Project structure

```
MakanYuk/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── uploads/          # uploaded files stored here
│   └── src/
│       ├── middleware/   # JWT auth, per-module upload handlers
│       ├── modules/
│       │   ├── controllers/
│       │   ├── services/
│       │   ├── repositories/
│       │   └── routes/   # protected (admin) and public routes
│       └── index.js
│
└── frontend/
    ├── public/
    │   ├── admin/        # admin panel pages
    │   └── user/         # customer-facing pages
    └── src/
        ├── admin/        # JS logic for admin pages
        ├── api/
        │   ├── admin/    # API calls to admin endpoints
        │   └── user/     # API calls to public endpoints
        └── user/         # JS logic for customer pages
```

---

## Getting started

**Prerequisites:** Node.js v18+ and MySQL.

### Backend

```bash
cd backend
cp .env.example .env
```

Fill in your `.env` based on the provided `.env.example`, then:

```bash
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` by default.

---

## Backend architecture

Follows a 3-layer pattern throughout:

```
Route → Controller → Service → Repository (Prisma)
```

Each feature module (menu, banner, voucher, etc.) has its own file at every layer. Public routes require no authentication. Admin routes are protected by JWT middleware.

---

## Database schema

| Table | Description |
|---|---|
| `admin` | Administrator accounts |
| `menu` | Menu items |
| `kategori_menu` | Menu categories |
| `media` | Photos and videos per menu item |
| `banner` | Promotional banners |
| `popup_iklan` | Popup advertisements |
| `voucher` | Discount codes with validity dates |
| `informasi_restoran` | Restaurant info (vision, mission, logo, etc.) |
| `qrcode` | QR codes per table |
