
# LINE BALANCING TYCOON

### Game Simulasi Keseimbangan Lini Perakitan Berbasis Algoritma RPW

## 1. Deskripsi Proyek

Line Balancing Tycoon merupakan aplikasi web simulasi yang dirancang untuk membantu pengguna memahami proses keseimbangan lini perakitan (Assembly Line Balancing).

Aplikasi ini menggunakan metode Ranked Positional Weight (RPW) untuk menentukan prioritas elemen pekerjaan berdasarkan waktu pengerjaan dan hubungan antarpekerjaan.

Pengguna dapat memasukkan elemen pekerjaan, menentukan waktu pengerjaan, mengatur hubungan pendahulu, serta menjalankan simulasi pembagian pekerjaan ke dalam beberapa stasiun kerja.

## 2. Tujuan Aplikasi

- Memahami konsep keseimbangan lini perakitan.
- Menerapkan algoritma Ranked Positional Weight.
- Menghitung efisiensi dan waktu menganggur lini produksi.
- Memahami penerapan Object-Oriented Programming.
- Mengimplementasikan asynchronous programming dan pengelolaan database.

## 3. Fitur Aplikasi

### A. Manajemen Elemen Pekerjaan
- Menambahkan elemen pekerjaan.
- Melihat daftar pekerjaan.
- Mengubah data pekerjaan.
- Menghapus pekerjaan.
- Mengatur waktu pengerjaan.
- Menentukan pekerjaan pendahulu.

### B. Simulasi RPW
- Menghitung Ranked Positional Weight.
- Mengurutkan elemen pekerjaan berdasarkan bobot posisi.
- Membagi elemen pekerjaan ke stasiun kerja.
- Memperhatikan hubungan precedence.
- Memperhatikan batas Cycle Time.

### C. Analisis Hasil
- Menampilkan peringkat RPW.
- Menampilkan pembagian stasiun kerja.
- Menghitung Line Efficiency.
- Menghitung Idle Time.
- Menghitung Balance Delay.
- Menampilkan tingkat penggunaan stasiun kerja.

### D. Penyimpanan Data
- Menggunakan database SQLite.
- Mengelola data melalui Sequelize ORM.
- Menyimpan riwayat simulasi dalam format JSON Lines.

## 4. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| JavaScript | Bahasa pemrograman utama |
| Node.js | Runtime JavaScript |
| Express.js | Backend dan routing |
| EJS | Template halaman web |
| Sequelize | Object Relational Mapping |
| SQLite | Database |
| Promise / Async-Await | Pengelolaan proses asynchronous |
| HTML & CSS | Struktur dan tampilan website |

## 5. Penerapan Algoritma

Aplikasi menggunakan metode Ranked Positional Weight (RPW).

Rumus Positional Weight:

PW(i) = t(i) + Σ t(j)

Keterangan:
- PW(i): Bobot posisi pekerjaan.
- t(i): Waktu pengerjaan pekerjaan tersebut.
- t(j): Waktu seluruh pekerjaan penerus yang unik.

Rumus efisiensi lini:

E = [Σt / (N × C)] × 100%

Keterangan:
- E: Efisiensi lini.
- Σt: Total waktu seluruh pekerjaan.
- N: Jumlah stasiun kerja.
- C: Cycle Time.

## 6. Struktur Project

line-balancing-tycoon/
- config/ : Konfigurasi database.
- database/ : Penyimpanan database SQLite.
- docs/ : Dokumentasi dan diagram sistem.
- models/ : Model database Sequelize.
- public/ : File CSS dan JavaScript frontend.
- services/ : Class OOP, algoritma RPW, dan riwayat simulasi.
- views/ : Halaman EJS.
- logs/ : Riwayat hasil simulasi.
- app.js : File utama aplikasi.
- package.json : Konfigurasi project.
- README.md : Dokumentasi project.

## 7. Instalasi dan Menjalankan Aplikasi

### Persyaratan
- Node.js
- npm
- Visual Studio Code (disarankan)

### Langkah Instalasi

1. Clone atau download repository project.
2. Buka folder project menggunakan Visual Studio Code.
3. Buka terminal.
4. Install seluruh dependencies:

npm install

5. Jalankan aplikasi:

npm run dev

Pada Windows PowerShell, dapat menggunakan:

npm.cmd install

npm.cmd run dev

6. Buka browser dan kunjungi:

http://localhost:3000

Database SQLite dan tabel akan dibuat secara otomatis ketika aplikasi pertama kali dijalankan.

Aplikasi tidak menyediakan elemen pekerjaan bawaan. Pengguna harus memasukkan elemen pekerjaan sendiri.

## 8. Cara Menggunakan Aplikasi

1. Buka halaman Beranda.
2. Pilih menu Elemen Pekerjaan.
3. Tambahkan elemen pekerjaan beserta durasi dan pendahulunya.
4. Pastikan seluruh hubungan pekerjaan sudah sesuai.
5. Buka menu Simulasi RPW.
6. Masukkan Cycle Time.
7. Jalankan perhitungan.
8. Amati peringkat RPW, pembagian stasiun kerja, dan hasil efisiensi lini.

## 9. Dokumentasi

Dokumentasi teknis tersedia di dalam folder docs, meliputi:

- ERD (Entity Relationship Diagram).
- Class Diagram.
- Penjelasan struktur sistem.

## 10. Catatan Pengembangan

Algoritma RPW pada aplikasi menggunakan pendekatan heuristik berdasarkan bobot posisi, hubungan precedence, dan batas Cycle Time.

Hasil pembagian stasiun kerja mengikuti aturan prioritas yang diterapkan dan tidak selalu menjamin jumlah stasiun kerja minimum secara global.
