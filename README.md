# SUMBAREKSIS CMS — Versi 1.0

Portal berita statis + Admin Panel berbasis Firebase (Authentication, Cloud Firestore, Storage). Tampilan awal memakai identitas biru-putih dengan aksen oranye dan slogan **Jembatan Hati · Membangun Sumbar Madani**.

## Isi paket
- `index.html` — website publik.
- `admin/index.html` — login dan dashboard Super Admin.
- `js/firebase.js` — konfigurasi Firebase yang perlu kamu isi.
- `js/public.js` — pemuatan berita publik.
- `js/admin.js` — login, CRUD artikel, upload gambar, dan pengaturan identitas/tampilan dasar.
- `firestore.rules` dan `storage.rules` — aturan keamanan awal.
- `.github/workflows/pages.yml` — deploy otomatis ke GitHub Pages.
- `assets/logo-konsep.png` — konsep logo yang disetujui untuk referensi visual.

## Sebelum mulai
1. Buat akun Google khusus pengelola dan akun GitHub milikmu sendiri.
2. Buat project baru di Firebase Console.
3. Tambahkan aplikasi Web (ikon `</>`), lalu salin konfigurasi Firebase.
4. Buka `js/firebase.js` dan ganti seluruh nilai `ISI_...` dengan nilai dari Firebase Console. Gunakan nilai `storageBucket` persis seperti yang diberikan Console.
5. Di Firebase Authentication, aktifkan provider **Email/Password**.
6. Buat akun admin melalui Authentication > Users > Add user. Gunakan email admin milikmu dan password kuat. Jangan masukkan password ke file website.
7. Salin **UID** user admin yang dibuat.
8. Ganti `GANTI_DENGAN_UID_ADMIN` di `firestore.rules` dan `storage.rules` dengan UID tersebut. Jangan mengganti dengan email.
9. Buat Cloud Firestore Database. Mulai dalam production mode, lalu terbitkan isi `firestore.rules` melalui tab Rules.
10. Aktifkan Firebase Storage, lalu terbitkan isi `storage.rules` melalui tab Rules. Ikuti informasi paket/billing yang tampil di Firebase Console; ketersediaan Storage dan kuota dapat bergantung pada paket serta kebijakan terbaru.

## Konfigurasi Firebase yang perlu ditempel
Di Firebase Console: Project settings (ikon roda gigi) > General > Your apps > SDK setup and configuration > Config. Salin `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, dan `appId` ke `js/firebase.js`.

`apiKey` konfigurasi Firebase web bukan password admin. Namun jangan pernah menaruh service-account JSON, private key, atau kredensial server di repositori publik. Keamanan data ditentukan oleh Rules dan pembatasan akses.

## Hosting GitHub Pages
1. Buat repository baru di GitHub, misalnya `sumbareksis`.
2. Ekstrak ZIP ini di komputer/HP. Unggah semua isi folder (bukan folder induk tambahan) ke repository.
3. Pastikan file `index.html` berada di root repository dan workflow ada di `.github/workflows/pages.yml`.
4. Buka repository > Settings > Pages.
5. Pada Build and deployment, pilih **GitHub Actions**.
6. Pastikan branch utama bernama `main`, lalu commit/push seluruh file.
7. Buka tab Actions dan tunggu workflow “Deploy Sumbareksis to GitHub Pages” berhasil.
8. Alamat biasanya `https://USERNAME.github.io/sumbareksis/`. Ganti `USERNAME` dengan username GitHub milikmu.
9. Halaman admin: `https://USERNAME.github.io/sumbareksis/admin/`.

## Daftarkan domain GitHub Pages di Firebase
Firebase Console > Authentication > Settings > Authorized domains > Add domain. Tambahkan `USERNAME.github.io` (tanpa `https://` dan tanpa path). Tambahkan juga domain khusus jika kelak dipakai. Jika domain tidak terdaftar, login Firebase dapat ditolak.

## Uji coba pertama
1. Buka halaman `/admin/`.
2. Login dengan email/password yang dibuat di Firebase Authentication.
3. Buat artikel draft, lalu simpan.
4. Edit artikel dan pilih status “Terbitkan”.
5. Upload foto utama (maksimum 10 MB sesuai Storage Rules).
6. Buka halaman publik dan periksa artikel.
7. Ubah warna atau tagline di menu Tampilan & Pengaturan, lalu simpan. Warna dan identitas yang didukung akan diterapkan pada pemuatan ulang halaman publik.

## Catatan penting tentang keamanan
- Admin Panel adalah halaman publik yang bisa dibuka siapa saja, tetapi tindakan database/storage harus ditolak oleh Firebase Rules kecuali UID admin yang ditentukan.
- Buat hanya satu akun admin. Jangan membagikan password.
- Setelah mengganti UID di Rules, publish Rules dan tes menggunakan akun admin serta akun non-admin.
- Jangan memakai aturan sementara `allow read, write: if true` di produksi.
- Buat backup data secara berkala. Penghapusan artikel pada versi ini langsung menghapus dokumen; belum ada tempat sampah/undo.

## Batasan versi 1.0 yang perlu diketahui
Ini adalah fondasi fungsional awal, bukan CMS setara WordPress. Editor artikel menggunakan area teks (belum rich-text WYSIWYG), pengaturan tampilan yang diterapkan langsung mencakup nama portal, warna utama/aksen, dan logo; builder drag-and-drop homepage, manajemen menu visual, galeri media, jadwal terbit, komentar, analitik pengunjung, SEO per artikel lanjutan, dan halaman dinamis belum dibuat. Struktur Firebase sudah menyiapkan ruang untuk pengembangan berikutnya. Jangan mengiklankan fitur yang belum tersedia.

## Pemeriksaan teknis
- Semua tautan aset internal memakai path relatif agar bekerja pada project GitHub Pages.
- Firebase SDK dimuat melalui modul CDN; perlu koneksi internet.
- Query artikel publik membaca dokumen `status: published` dan mengurutkan `publishedAt`.
- Jika Firestore menampilkan pesan index required, ikuti tautan pembuatan index yang disediakan Firebase Console.
- Jika login gagal, periksa Firebase config, provider Email/Password, Authorized domains, dan UID admin di Rules.
- Jika upload gagal, periksa Storage sudah aktif, billing/kuota, dan Storage Rules.
