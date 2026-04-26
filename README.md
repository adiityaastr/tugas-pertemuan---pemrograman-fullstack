# Fullstack CRUD User App

Aplikasi web fullstack untuk manajemen data user dengan autentikasi JWT, dashboard chart, pagination, search, filter, export data, dan session management.

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Node.js + Express.js |
| Database | MySQL (mysql2) |
| Frontend | Vue 3 (CDN), Bootstrap 5 |
| Auth | JSON Web Token + bcryptjs |
| Chart | Chart.js |
| Export PDF | jsPDF + jsPDF-AutoTable |
| Export CSV | Native JavaScript (Blob API) |

## Struktur Project

```
tugas5-pemrograman-fullstack/
├── server.js                          # Entry point (port 3000)
├── app.js                             # Express config (middleware, routes, static)
├── fullstack.sql                      # Database + tabel + data sample
├── config/
│   ├── db.js                          # Koneksi MySQL
│   ├── middleware/auth.js             # JWT verification middleware
│   └── controllers/userController.js  # CRUD + Auth logic
├── models/
│   └── userModel.js                   # Database queries
├── routes/
│   └── userRoutes.js                  # Route definitions
└── public/
    └── index.html                     # Vue 3 SPA (frontend)
```

## Instalasi

### Prasyarat

- Node.js v16+
- MySQL / XAMPP (port 3306)

### Langkah-langkah

```bash
# 1. Install dependencies
npm install

# 2. Import database
mysql -u root < fullstack.sql

# 3. Jalankan server
npm start
```

Buka browser: **http://localhost:3000**

> Jika MySQL menggunakan password, edit `config/db.js` pada field `password`.

## Akun Default

| Name | Email | Password | Phone |
|------|-------|----------|-------|
| Admin | admin@mail.com | 123456 | 081234567890 |
| Budi Santoso | budi@gmail.com | password | 081298765432 |
| Siti Rahayu | siti@yahoo.com | rahasia | 085611223344 |
| Andi Pratama | andi@gmail.com | admin123 | 087855667788 |

## API Endpoints

Base URL: `http://localhost:3000/api/users`

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/` | No | Register user baru |
| POST | `/login` | No | Login (mendapat JWT) |
| GET | `/` | JWT | Ambil semua user |
| POST | `/update/:id` | JWT | Update user |
| DELETE | `/:id` | JWT | Hapus user |

### Contoh

```bash
# Register
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@mail.com","phone":"08123456","password":"123456"}'

# Login
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mail.com","password":"123456"}'

# Get users (with token)
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer <token>"

# Update
curl -X POST http://localhost:3000/api/users/update/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Admin Updated","email":"admin@mail.com","phone":"081234567891"}'

# Delete
curl -X DELETE http://localhost:3000/api/users/4 \
  -H "Authorization: Bearer <token>"
```

## Fitur

### Authentication
- Login & Register
- Password di-hash (bcryptjs)
- JWT token berlaku 1 jam
- Switch form Login/Register

### Session Management
- Timer countdown di header dashboard (`Sesi: 58:30`)
- Auto-logout saat token expired
- Validasi token saat refresh halaman
- Middleware backend verifikasi JWT di setiap request

### CRUD User
- Create, Read, Update, Delete
- Edit langsung dari tabel (form switch ke mode update)

### Search & Filter
- Pencarian real-time (nama, email, no HP)
- Filter dropdown domain email (gmail.com, yahoo.com, dll.)
- Domain di-generate otomatis dari data yang ada

### Pagination
- 5 data per halaman
- Navigasi halaman dengan nomor & tombol Prev/Next
- Auto-reset saat search/filter berubah

### Export Data
- Dropdown pilih format: **CSV** atau **PDF**
- Export data yang sedang terfilter
- CSV: file `users_data.csv`
- PDF: file `users_data.pdf` (tabel rapi via jsPDF-AutoTable)

### Chart
- Bar chart jumlah user per domain email
- Update otomatis saat data berubah

## Arsitektur

```
Alur Request:

Browser (Vue 3)
    │
    ├── POST /api/users/login ──► userController.loginUser ──► UserModel.findByEmail ──► MySQL
    │                                                                    │
    │                              ◄── JWT token ◄───────────────────────┘
    │
    ├── GET /api/users ──────► authMiddleware ──► userController.getUsers ──► MySQL
    ├── POST /api/users/update/:id ► authMiddleware ──► userController.updateUser ──► MySQL
    └── DELETE /api/users/:id ► authMiddleware ──► userController.deleteUser ──► MySQL
```

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `ECONNREFUSED` | Pastikan MySQL berjalan di port 3306 |
| `ER_ACCESS_DENIED_ERROR` | Cek user/password di `config/db.js` |
| `ER_BAD_DB_ERROR` | Import `fullstack.sql` terlebih dahulu |
| Login tidak berubah | Pastikan server berjalan (`npm start`) |
| CORS error | Middleware `cors` sudah di-set di `app.js` |
| Chart tidak muncul | Pastikan ada data user di database |
| Export PDF kosong | Pastikan ada data yang terfilter |