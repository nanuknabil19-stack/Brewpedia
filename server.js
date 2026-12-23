// Memuat variabel lingkungan dari file .env
require('dotenv').config();

const path = require('path');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

// Middleware agar Express bisa membaca data JSON dari request frontend
app.use(express.json());

// Menyajikan file frontend statis dari folder public/ (termasuk public/index.html)
app.use(express.static(path.join(__dirname, 'public')));

// --- INISIALISASI DATABASE SQLITE ---
const dbPath = path.join(__dirname, 'brewpedia.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal terhubung ke SQLite:', err.message);
  } else {
    console.log('Terhubung ke database SQLite di:', dbPath);
    initializeTables();
  }
});

// Membuat tabel users dan favorite_brews jika belum ada
function initializeTables() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS favorite_brews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        recipe_id TEXT,
        coffee_grams INTEGER NOT NULL,
        water_ml INTEGER NOT NULL,
        milk_ml INTEGER DEFAULT 0,
        milk_label TEXT DEFAULT 'Susu',
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
  });
}

// Helper untuk membungkus query SQLite berbasis Promise agar kode mudah dibaca
function dbRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function dbGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function dbAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Middleware verifikasi token JWT untuk rute yang membutuhkan login
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Silakan login terlebih dahulu.' });
  }

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({ message: 'Sesi tidak valid atau sudah kedaluwarsa.' });
    }
    req.user = decodedUser;
    next();
  });
}

// --- ENDPOINT AUTENTIKASI (REGISTER & LOGIN) ---

// 1. Register akun baru
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Email dan password (minimal 6 karakter) wajib diisi.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const displayName = (name && name.trim()) || normalizedEmail.split('@')[0];

    const existingUser = await dbGet('SELECT id FROM users WHERE email = ?', [normalizedEmail]);
    if (existingUser) {
      return res.status(409).json({ message: 'Email sudah terdaftar. Silakan masuk.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const inserted = await dbRun(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [displayName, normalizedEmail, passwordHash]
    );

    const userPayload = { id: inserted.id, name: displayName, email: normalizedEmail };
    const token = jwt.sign(userPayload, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      message: 'Registrasi berhasil!',
      token,
      user: userPayload
    });
  } catch (error) {
    console.error('Error di /api/register:', error);
    return res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
});

// 2. Login akun yang sudah ada
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password wajib diisi.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await dbGet('SELECT * FROM users WHERE email = ?', [normalizedEmail]);

    if (!user) {
      return res.status(401).json({ message: 'Email atau password salah.' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email atau password salah.' });
    }

    const userPayload = { id: user.id, name: user.name, email: user.email };
    const token = jwt.sign(userPayload, JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      message: 'Login berhasil!',
      token,
      user: userPayload
    });
  } catch (error) {
    console.error('Error di /api/login:', error);
    return res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
});

// --- ENDPOINT RACIKAN FAVORIT (TERPROTEKSI LOGIN) ---

// 3. Ambil semua racikan favorit milik user yang sedang login
app.get('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const rows = await dbAll(
      `SELECT id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes, created_at
       FROM favorite_brews
       WHERE user_id = ?
       ORDER BY id DESC`,
      [req.user.id]
    );
    return res.json({ favorites: rows });
  } catch (error) {
    console.error('Error di GET /api/favorites:', error);
    return res.status(500).json({ message: 'Gagal memuat daftar favorit.' });
  }
});

// 4. Simpan racikan favorit baru ke SQLite
app.post('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const { title, recipeId, coffeeGrams, waterMl, milkMl, milkLabel, notes } = req.body;

    if (!title || !coffeeGrams || !waterMl) {
      return res.status(400).json({ message: 'Nama racikan dan takaran kopi/air wajib diisi.' });
    }

    const inserted = await dbRun(
      `INSERT INTO favorite_brews
        (user_id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        title.trim(),
        recipeId || null,
        Number(coffeeGrams),
        Number(waterMl),
        Number(milkMl || 0),
        milkLabel || 'Susu',
        (notes || '').trim()
      ]
    );

    const createdItem = await dbGet(
      `SELECT id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes, created_at
       FROM favorite_brews WHERE id = ?`,
      [inserted.id]
    );

    return res.status(201).json({
      message: 'Racikan berhasil disimpan ke favorit!',
      favorite: createdItem
    });
  } catch (error) {
    console.error('Error di POST /api/favorites:', error);
    return res.status(500).json({ message: 'Gagal menyimpan racikan favorit.' });
  }
});

// 5. Hapus racikan favorit berdasarkan ID milik user tersebut
app.delete('/api/favorites/:id', authenticateToken, async (req, res) => {
  try {
    const favId = Number(req.params.id);
    const deleted = await dbRun(
      'DELETE FROM favorite_brews WHERE id = ? AND user_id = ?',
      [favId, req.user.id]
    );

    if (deleted.changes === 0) {
      return res.status(404).json({ message: 'Racikan tidak ditemukan.' });
    }

    return res.json({ message: 'Racikan berhasil dihapus.' });
  } catch (error) {
    console.error('Error di DELETE /api/favorites/:id:', error);
    return res.status(500).json({ message: 'Gagal menghapus racikan.' });
  }
});

// Menjalankan server Express
app.listen(PORT, () => {
  console.log(`Server Brewpedia berjalan di http://localhost:${PORT}`);
});