# ☕ DISTRICT COFFEE - TERMUX DEVELOPMENT SUITE

```text
 ╭────────────────────────────────────────────────────────────────────────────╮
 │   _____  _     _  _____  _______  ______  _____  _______ _______          │
 │   |     \ |     | |_____]    |    |_____/    |    |          |             │
 │   |_____/ |_____| |          |    |    \_  __|__  |_____     |             │
 │                                                                            │
 │          _____   _____  _______ _______ _______ _______                    │
 │         |     | |     | |_____  |______ |______ |______                    │
 │         |_____| |_____| |       |       |______ |______                    │
 │                                                                            │
 │   >>  MOBILE DEVELOPER ENVIRONMENT & PREMIUM TERMINAL CUSTOMIZATION  <<   │
 ╰────────────────────────────────────────────────────────────────────────────╯
```

> **Catatan:** Selamat datang di **District Coffee Terminal Developer Suite**! Panduan ini dirancang khusus untuk menjalankan, mengelola, dan mengembangkan ekosistem **District Coffee** (Laravel v10+ Backend & Next.js v15+ Frontend) langsung dari smartphone Android Anda menggunakan **Termux**.

---

## ⚡ QUICK START: JADIKAN TERMUX ANDA PREMIUM!

Untuk menyulap Termux Anda menjadi terminal developer yang interaktif, penuh warna, dan otomatis terintegrasi dengan workflow **District Coffee**, kami telah menyediakan skrip automasi **`termux-setup.sh`**.

### 🌟 Fitur Termux Premium District Coffee:
* 🎨 **Dashboard Banner & MOTD Kustom:** Tampilan logo ASCII District Coffee dengan gradasi warna yang menawan setiap kali terminal dibuka.
* 📊 **Live System Info:** Menampilkan status baterai, RAM, penyimpanan internal, dan alamat IP perangkat Anda secara real-time.
* 🚦 **Service Status Checker:** Panel mini yang otomatis mendeteksi apakah database MariaDB, server Backend (Laravel), dan server Frontend (Next.js) sedang aktif atau mati.
* ⌨️ **Smart Aliases (Shortcuts):** Tidak perlu mengetik perintah panjang! Cukup ketik perintah singkat untuk mengontrol server.
* 🛠️ **Developer Tools:** Otomatis memasang `tmux`, `bat` (cat dengan sintaks berwarna), `glow` (pembaca markdown estetik), `fastfetch`/`neofetch`, `figlet`, dan `lolcat`.

### 🚀 Cara Pasang dalam 1 Detik:
Buka Termux Anda, lalu jalankan perintah berikut:
```bash
curl -sSL https://raw.githubusercontent.com/username/distric-coffe/main/termux-setup.sh | bash
```
*(Catatan: Sesuaikan URL di atas dengan repositori git Anda, atau jalankan file lokal dengan `./termux-setup.sh` setelah dikloning).*

---

## 🛠️ PERSYARATAN & INSTALASI MANUAL

Jika Anda ingin melakukan instalasi secara manual langkah demi langkah di Termux, ikuti panduan terstruktur di bawah ini.

### 1. Update Lingkungan Termux
Pastikan repositori Termux Anda mutakhir untuk menghindari error dependency:
```bash
pkg update -y && pkg upgrade -y
```

### 2. Pasang Package Utama
Pasang PHP, Node.js (LTS), MariaDB, Composer, Git, dan perkakas penunjang estetika:
```bash
pkg install php nodejs-lts mariadb git composer tmux neofetch bat glow -y
```

### 3. Kloning Project District Coffee
Kloning repositori ini ke dalam direktori home Termux Anda:
```bash
cd ~
git clone https://github.com/username/distric-coffe.git
cd distric-coffe
```

---

## 📡 CONFIGURING SERVICES (DATABASE & RUNTIMES)

```text
 ╭──────────────────────────────────────────────────────────╮
 │  DATABASE SERVER (MariaDB)                               │
 ╰──────────────────────────────────────────────────────────╯
```
Secara default, MariaDB di Termux tidak berjalan otomatis. Lakukan konfigurasi awal:

1. **Inisialisasi Database:**
   ```bash
   mysql_install_db
   ```
2. **Jalankan Daemon database:**
   ```bash
   mysqld_safe --datadir=${PREFIX}/var/lib/mysql &
   ```
   *(Tanda `&` menjalankan database di latar belakang/background).*
3. **Buat Database Baru:**
   Masuk ke MySQL terminal (default tanpa password di Termux):
   ```bash
   mysql -u $(whoami)
   ```
   Di dalam prompt MariaDB, buat database:
   ```sql
   CREATE DATABASE distric_coffee;
   EXIT;
   ```

---

## ⚙️ SETTING UP BACKEND & FRONTEND

Buka jendela terminal baru atau gunakan `tmux` untuk membagi layar menjadi beberapa panel.

### 🖥️ 1. Setup Backend (Laravel)
Masuk ke folder backend, atur konfigurasi env, pasang dependensi, dan jalankan server:
```bash
cd ~/distric-coffe/backend
cp .env.example .env
```
Sesuaikan konfigurasi database di file `.env`. Gunakan editor teks terminal pilihan Anda (misalnya `nano` atau `micro`):
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=distric_coffee
DB_USERNAME=your_termux_username  # Ketik: 'whoami' di terminal untuk tahu username Anda
DB_PASSWORD=
```
Setelah itu, instal paket PHP dan buat kunci enkripsi aplikasi:
```bash
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
```
Jalankan server backend Laravel:
```bash
php artisan serve --host=0.0.0.0 --port=8000
```
Laravel Anda kini dapat diakses secara lokal di perangkat Android Anda lewat browser: `http://localhost:8000` atau melalui jaringan Wi-Fi lokal dengan alamat IP HP Anda!

---

### 🎨 2. Setup Frontend (Next.js)
Gunakan terminal/panel baru, masuk ke direktori frontend, lalu pasang dependensi Node.js:
```bash
cd ~/distric-coffe/frontend
npm install
```
Jalankan Next.js dalam mode development:
```bash
npm run dev -- -p 3000 -H 0.0.0.0
```
*(Flag `-H 0.0.0.0` memastikan server Next.js dapat diakses oleh perangkat lain di jaringan Wi-Fi yang sama).*
Next.js kini berjalan di: `http://localhost:3000`.

---

## 🎯 PERINTAH PINTAS (ALIASES) DISTRICT COFFEE

Jika Anda menggunakan skrip `termux-setup.sh`, Anda dapat menggunakan perintah pintas premium berikut untuk menghemat waktu:

| Perintah | Deskripsi | Kegunaan |
| :--- | :--- | :--- |
| `dc-start` | **Start All Servers (Tmux)** | Menjalankan Database, Backend, & Frontend secara otomatis di 1 layar tmux terbagi! |
| `dc-db` | **Start Database** | Menjalankan daemon MariaDB secara background. |
| `dc-backend`| **Start Laravel Backend** | Berpindah otomatis ke direktori backend dan menjalankan `php artisan serve`. |
| `dc-frontend`| **Start Next.js Frontend** | Berpindah otomatis ke direktori frontend dan menjalankan `npm run dev`. |
| `dc-status` | **Show Server Status** | Memeriksa apakah database dan server berjalan, serta menampilkan spesifikasi hardware. |
| `dc-info` | **Show Project Info** | Menampilkan peta port, URL lokal, dan status deployment. |

---

## 📺 CARA TERBAIK MELIHAT README INI DI TERMUX!

Jangan gunakan `cat` biasa! Kami menyarankan dua cara modern ini agar layout Markdown terlihat super premium di Termux Anda:

### 1. Menggunakan `glow` (Sangat Direkomendasikan 🌟)
Glow memformat Markdown dengan warna-warna keren dan tata letak yang rapi di CLI:
```bash
glow README.md
```

### 2. Menggunakan `bat` (Dilengkapi Syntax Color & Line Numbers)
```bash
bat README.md
```

---

```text
 ╭──────────────────────────────────────────────────────────────────────────╮
 │  ☕ District Coffee Development Team © 2026. Made with ❤️ for Termux.      │
 ╰──────────────────────────────────────────────────────────────────────────╯
```
