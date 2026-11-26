const express = require('express');
const app = express();
const port = 4000;

// 1. Konfigurasi Template Engine EJS
app.set('view engine', 'ejs');

// 2. MIDDLEWARE: Timestamp Logger
app.use((req, res, next) => {
    const now = new Date();
    const timestamp = now.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
    console.log(`[${timestamp}] ${req.method} → ${req.url}`);
    next();
});

// 3. MIDDLEWARE: Static Files dari folder 'public'
app.use(express.static('public'));

// 4. MIDDLEWARE: Baca data form POST
app.use(express.urlencoded({ extended: true }));

// 5. ROUTING: Halaman Profil Dinamis
app.get('/profile/:nama', (req, res) => {
    const nama = req.params.nama;
    res.render('profil', { nama: nama });
});

// 6. ROUTING: Tampilkan Form Kontak
app.get('/contact', (req, res) => {
    res.render('contact');
});

// 7. ROUTING: Proses Form → Halaman Konfirmasi
app.post('/contact', (req, res) => {
    const pesan = req.body.pesan;
    res.render('konfirmasi', { pesan: pesan });
});

// Jalankan server di port 4000
app.listen(port, () => {
    console.log(`✅ Server Tugas berjalan di http://localhost:${port}`);
    console.log(`   Akses profil: http://localhost:${port}/profile/NamaMu`);
});