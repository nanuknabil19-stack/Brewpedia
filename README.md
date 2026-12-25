# Brewpedia --- Panduan Belajar & Menyeduh Kopi

Brewpedia adalah aplikasi web edukasi kopi yang dirancang untuk membantu
pengguna mengenal peralatan seduh, bahan dan karakter rasa, resep, serta
proses penyeduhan kopi melalui panduan dan fitur interaktif.

-   **Website:** https://brewpedia-nabil.up.railway.app/
-   **Repository:** https://github.com/nanuknabil19-stack/Brewpedia
-   **Jenis proyek:** Personal project, pengembangan berbantuan AI
-   **Teknologi:** HTML, CSS, JavaScript, Node.js, Express.js, SQLite,
    PostgreSQL

## Latar Belakang dan Tujuan

Brewpedia dibuat sebagai platform belajar kopi yang menggabungkan
informasi dasar dan alat bantu praktis dalam satu aplikasi. Tujuannya
adalah membuat pengguna lebih mudah mempelajari peralatan, memahami
karakter bahan, mengikuti resep, dan menyimpan racikan yang disukai.

## Kontribusi Saya

Saya memulai proyek dari ide dan konsep Brewpedia, menentukan tujuan
aplikasi serta fitur yang ingin disediakan, kemudian menggunakan bantuan
AI/tools untuk mendukung proses implementasi. Saya mencoba dan
mengevaluasi hasil implementasi melalui website yang berjalan, lalu
melakukan penyesuaian berdasarkan hasil pemeriksaan.

**Catatan transparansi:** proyek ini dikembangkan dengan bantuan
AI/tools. Deskripsi kontribusi ini tidak menyatakan bahwa seluruh kode
ditulis secara manual oleh saya.

## Fitur Utama

-   **Katalog peralatan kopi:** informasi alat seduh, fungsi, dan
    panduan penggunaannya.
-   **Eksplorasi bahan dan karakter rasa:** penelusuran biji kopi, susu,
    pemanis, dan karakter rasa.
-   **Flavor Matcher dan Pairing Lab:** fitur eksplorasi serta simulasi
    kombinasi bahan/racikan.
-   **Resep dan panduan bertahap:** resep kopi dengan instruksi
    penyeduhan per langkah.
-   **Kalkulator takaran dan brew timer:** alat bantu perhitungan
    takaran dan pengaturan waktu seduh.
-   **Kamus kopi:** penjelasan istilah yang umum digunakan dalam
    penyeduhan kopi.
-   **Akun pengguna dan racikan favorit:** registrasi/login serta
    penyimpanan dan penghapusan racikan favorit.

## Teknologi

### Frontend

-   HTML
-   CSS
-   JavaScript
-   Tailwind CSS melalui CDN

### Backend dan penyimpanan

-   Node.js
-   Express.js
-   SQLite untuk penggunaan lokal
-   PostgreSQL ketika `DATABASE_URL` tersedia (misalnya lingkungan
    cloud)
-   bcryptjs untuk hashing password
-   JSON Web Token (JWT) untuk autentikasi

## Struktur Proyek

``` text
Brewpedia/
├── public/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Menjalankan Secara Lokal

1.  Pastikan Node.js dan npm sudah terpasang.

2.  Clone repository:

    ``` bash
    git clone https://github.com/nanuknabil19-stack/Brewpedia.git
    cd Brewpedia
    ```

3.  Pasang dependensi:

    ``` bash
    npm install
    ```

4.  Jalankan aplikasi:

    ``` bash
    npm start
    ```

5.  Buka `http://localhost:3000` di browser.

Secara default, aplikasi menggunakan SQLite untuk penggunaan lokal. Jika
variabel lingkungan `DATABASE_URL` tersedia, server akan menggunakan
PostgreSQL. Untuk deployment, atur `JWT_SECRET` dengan nilai rahasia
yang kuat. Jangan memasukkan kredensial atau file `.env` ke repository
publik.

## Hasil

Brewpedia telah dipublikasikan dan dapat diakses melalui tautan website
di bagian atas README. Pengembangan menghasilkan aplikasi web yang
menggabungkan materi edukasi kopi, alat bantu interaktif, serta fitur
akun dan penyimpanan racikan favorit.

## Pengembangan Selanjutnya

-   Menambah pengujian otomatis untuk alur utama.
-   Memperkuat validasi input dan penanganan error.
-   Melengkapi dokumentasi serta screenshot setiap fitur.
-   Meninjau konfigurasi keamanan dan pengelolaan rahasia sebelum
    penggunaan lebih luas.

## Lisensi

Belum ditentukan. Hubungi pemilik repository untuk informasi penggunaan
dan distribusi kode.

## Live Demo

Coba aplikasi Brewpedia secara langsung melalui tautan berikut:

**(https://brewpedia-nabil.up.railway.app/)**
