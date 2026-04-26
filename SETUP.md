# Fullstack Web App - CRUD User dengan Auth

## Daftar Isi
1. [Deskripsi](#deskripsi)
2. [Tech Stack](#tech-stack)
3. [Struktur Folder](#struktur-folder)
4. [Prasyarat](#prasyarat)
5. [Instalasi & Setup](#instalasi--setup)
6. [Menjalankan Aplikasi](#menjalankan-aplikasi)
7. [Akun Default](#akun-default)
8. [API Endpoints](#api-endpoints)
9. [Fitur Lengkap](#fitur-lengkap)
10. [Penjelasan Arsitektur](#penjelasan-arsitektur)

---

## Deskripsi

Aplikasi web fullstack untuk manajemen data user (CRUD) dengan sistem autentikasi JWT, dashboard chart, pagination, search, filter, export data, dan session management. Dibangun sebagai tugas Pemrograman Fullstack.

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Backend** | Node.js + Express.js |
| **Database** | MySQL (mysql2) |
| **Frontend** | Vue 3 (CDN), Bootstrap 5 |
| **Auth** | JSON Web Token (JWT) + bcryptjs |
| **Chart** | Chart.js |
| **PDF Export** | jsPDF + jsPDF-AutoTable |
| **CSV Export** | Native JavaScript (Blob API) |

---

## Struktur Folder

```
tugas5-pemrograman-fullstack/
├── server.js                          # Entry point server (port 3000)
├── app.js                             # Konfigurasi Express (middleware, routes, static)
├── package.json                       # Dependencies & scripts
├── fullstack.sql                      # SQL file: database + tabel + data sample
├── config/
│   ├── db.js                          # Koneksi MySQL ke database 'fullstack'
│   ├── middleware/
│   │   └── auth.js                    # Middleware JWT verification
│   └── controllers/
│       └── userController.js          # Logic: CRUD + Login + Auth
├── models/
│   └── userModel.js                  # Query database (users table)
├── routes/
│   └── userRoutes.js                 # Route definitions (/api/users)
└── public/
    └── index.html                     # Vue 3 SPA (frontend seluruhnya)
```

---

## Prasyarat

Pastikan sudah terinstall:
- **Node.js** (v16 atau lebih baru) - [Download](https://nodejs.org/)
- **MySQL / XAMPP** - Jalankan MySQL di port 3306
- **Browser modern** (Chrome, Firefox, Edge)

---

## Instalasi & Setup

### 1. Clone / Download Project

```bash
cd D:\tugas5-pemrograman fullstack
```

### 2. Install Dependencies

```bash
npm install
```

Dependencies yang diinstall:
- `express` - Web framework
- `mysql2` - MySQL driver
- `bcryptjs` - Hashing password
- `jsonwebtoken` - JWT token
- `cors` - Cross-origin resource sharing

### 3. Setup Database MySQL

Buka MySQL (phpMyAdmin / MySQL CLI / XAMPP), lalu import file SQL:

**Via phpMyAdmin:**
1. Buka `http://localhost/phpmyadmin`
2. Klik tab **Import**
3. Pilih file `fullstack.sql`
4. Klik **Go**

**Via MySQL CLI:**
```bash
mysql -u root < fullstack.sql
```

File `fullstack.sql` akan membuat:
- Database `fullstack`
- Tabel `users` dengan kolom: `id`, `name`, `email`, `phone`, `password`
- 4 data sample dengan password ter-hash

### 4. Konfigurasi Database (jika perlu)

Jika MySQL kamu punya password, edit file `config/db.js`:

```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: ' PasswordKamu',  // ubah di sini
  database: 'fullstack'
});
```

---

## Menjalankan Aplikasi

### 1. Jalankan Server

```bash
npm start
```

Output:
```
Server running on port 3000
MySQL Connected...
```

### 2. Buka Browser

Akses: **http://localhost:3000**

---

## Akun Default

| Name | Email | Password (plain) | Phone |
|------|-------|-------------------|-------|
| Admin | admin@mail.com | 123456 | 081234567890 |
| Budi Santoso | budi@gmail.com | password | 081298765432 |
| Siti Rahayu | siti@yahoo.com | rahasia | 085611223344 |
| Andi Pratama | andi@gmail.com | admin123 | 087855667788 |

> Password di database tersimpan dalam format hash bcrypt.

---

## API Endpoints

Base URL: `http://localhost:3000/api/users`

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| `POST` | `/` | Tidak | Register user baru |
| `POST` | `/login` | Tidak | Login, mendapatkan JWT token |
| `GET` | `/` | JWT | Ambil semua data user |
| `POST` | `/update/:id` | JWT | Update data user |
| `DELETE` | `/:id` | JWT | Hapus user |

### Contoh Request

**Register:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@mail.com","phone":"08123456","password":"123456"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mail.com","password":"123456"}'
```

**Get Users (dengan token):**
```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer <token_dari_login>"
```

**Update User:**
```bash
curl -X POST http://localhost:3000/api/users/update/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Admin Updated","email":"admin@mail.com","phone":"081234567891"}'
```

**Delete User:**
```bash
curl -X DELETE http://localhost:3000/api/users/4 \
  -H "Authorization: Bearer <token>"
```

---

## Fitur Lengkap

### 1. Authentication (Login & Register)
- Login dengan email dan password
- Register user baru (name, email, phone, password)
- Password di-hash menggunakan **bcryptjs** saat disimpan
- Login menghasilkan **JWT token** (berlaku 1 jam)
- Switch antara form Login dan Register

### 2. Session Management
- JWT token disimpan di `localStorage`
- Countdown timer sesi ditampilkan di header dashboard (`Sesi: 58:30`)
- **Auto-logout** saat token expired (1 jam)
- Validasi token saat halaman dimuat: jika token expired, langsung logout
- Middleware `auth.js` di backend memvalidasi token pada setiap request

### 3. CRUD User
- **Create**: Register user baru dari halaman login
- **Read**: Menampilkan data user di tabel dashboard
- **Update**: Edit data user (name, email, phone)
- **Delete**: Hapus user dengan konfirmasi

### 4. Search (Pencarian)
- Pencarian real-time berdasarkan **nama**, **email**, atau **no HP**
- Client-side filtering (tanpa request ke server)

### 5. Filter Domain
- Dropdown filter berdasarkan domain email (gmail.com, yahoo.com, dll.)
- Pilihan domain di-generate otomatis dari data user yang ada
- Bisa dikombinasikan dengan search

### 6. Pagination
- 5 data per halaman
- Navigasi halaman dengan tombol Prev/Next
- Nomor halaman ditampilkan (max 5 sekaligus)
- Otomatis reset ke halaman 1 saat search/filter berubah

### 7. Export Data (CSV & PDF)
- Dropdown format: **CSV** atau **PDF**
- Export data yang sedang ditampilkan (mengikuti filter & search aktif)
- **CSV**: File `users_data.csv` dengan kolom No, Nama, Email, No HP
- **PDF**: File `users_data.pdf` dengan tabel rapi menggunakan jsPDF-AutoTable

### 8. Chart Domain Email
- Bar chart otomatis menampilkan jumlah user per domain email
- Menggunakan **Chart.js**
- Update otomatis saat data berubah

---

## Penjelasan Arsitektur

### Alur Authentication

```
1. User mengisi form Login (email + password)
2. Frontend POST ke /api/users/login
3. Backend mencari user berdasarkan email
4. bcrypt.compareSync() membandingkan password
5. Jika valid: backend generate JWT token (1 jam)
6. Frontend simpan token di localStorage
7. Setiap request selanjutnya kirim token di header: Authorization: Bearer <token>
8. Backend middleware auth.js memverifikasi token
9. Jika token expired/invalid: response 401, frontend auto-logout
```

### Alur Data Flow

```
Browser (Vue 3)
    │
    ├── GET /api/users ──────► authMiddleware ──► userController.getUsers ──► UserModel.getAll ──► MySQL
    │                                                     │
    ├── POST /api/users ────► (tanpa auth) ───► userController.createUser ──► UserModel.create ──► MySQL
    │                                                     │
    ├── POST /api/users/login ► (tanpa auth) ──► userController.loginUser ──► UserModel.findByEmail ──► MySQL
    │                                                     │
    ├── POST /api/users/update/:id ► authMiddleware ──► userController.updateUser ──► UserModel.update ──► MySQL
    │                                                     │
    └── DELETE /api/users/:id ► authMiddleware ──► userController.deleteUser ──► UserModel.delete ──► MySQL
```

### Frontend Architecture

```
index.html (Single Page Application)
    │
    ├── State Management: Vue 3 Options API
    │   ├── isLoggedIn ──► mengontrol tampilan Login vs Dashboard
    │   ├── allUsers ──► menyimpan semua data user dari API
    │   ├── filteredUsers (computed) ──► hasil search + domain filter
    │   └── paginatedUsers (computed) ── slice data per halaman
    │
    ├── Components:
    │   ├── Login/Register Form
    │   ├── Dashboard Header (session timer + logout)
    │   ├── Chart (Chart.js bar chart)
    │   ├── Toolbar (search, filter domain, export)
    │   ├── Table (data user + edit/delete)
    │   └── Pagination
    │
    └── Libraries (CDN):
        ├── Vue 3
        ├── Bootstrap 5
        ├── Chart.js
        ├── jsPDF
        └── jsPDF-AutoTable
```

### Session Timer Mechanism

```
1. Saat login berhasil, token JWT disimpan
2. Payload token di-decode (base64) untuk mendapatkan exp timestamp
3. setInterval() setiap 1 detik menghitung sisa waktu
4. Countdown ditampilkan: "Sesi: MM:SS"
5. Jika waktu habis (remaining <= 0): auto-logout
6. Saat halaman di-refresh: cek token di localStorage
   - Jika masih valid: tetap login, lanjutkan timer
   - Jika expired: hapus token, tampilkan halaman login
```

---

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