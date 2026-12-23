// Memuat variabel lingkungan dari file .env
require('dotenv').config();

const path = require('path');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

// Deteksi otomatis: pakai PostgreSQL jika DATABASE_URL ada (di Railway), selain itu SQLite (lokal)
const usePostgres = !!process.env.DATABASE_URL;
let pgPool = null;
let sqliteDb = null;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- INISIALISASI DATABASE ---
if (usePostgres) {
  const { Pool } = require('pg');
  pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: false }
  });
  console.log('Terhubung ke database PostgreSQL (Cloud/Railway)');
  initializeTables().catch((err) => console.error('Gagal membuat tabel PostgreSQL:', err));
} else {
  const sqlite3 = require('sqlite3').verbose();
  const dbPath = path.join(__dirname, 'brewpedia.db');
  sqliteDb = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Gagal terhubung ke SQLite:', err.message);
    } else {
      console.log('Terhubung ke database SQLite (Lokal) di:', dbPath);
      initializeTables().catch((err) => console.error('Gagal membuat tabel SQLite:', err));
    }
  });
}

async function initializeTables() {
  if (usePostgres) {
    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS favorite_brews (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        recipe_id TEXT,
        coffee_grams INTEGER NOT NULL,
        water_ml INTEGER NOT NULL,
        milk_ml INTEGER DEFAULT 0,
        milk_label TEXT DEFAULT 'Susu',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Tabel PostgreSQL (users & favorite_brews) siap digunakan.');
  } else {
    await dbRun(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await dbRun(`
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
  }
}

// Helper universal untuk menjalankan query di PostgreSQL ($1, $2) atau SQLite (?, ?)
function toPgParams(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

async function dbGet(sql, params = []) {
  if (usePostgres) {
    const result = await pgPool.query(toPgParams(sql), params);
    return result.rows[0] || null;
  }
  return new Promise((resolve, reject) => {
    sqliteDb.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row || null);
    });
  });
}

async function dbAll(sql, params = []) {
  if (usePostgres) {
    const result = await pgPool.query(toPgParams(sql), params);
    return result.rows;
  }
  return new Promise((resolve, reject) => {
    sqliteDb.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function dbRun(sql, params = []) {
  if (usePostgres) {
    const result = await pgPool.query(toPgParams(sql), params);
    return { id: result.rows[0]?.id || null, changes: result.rowCount };
  }
  return new Promise((resolve, reject) => {
    sqliteDb.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

// Middleware verifikasi token JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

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

// --- ENDPOINT AUTENTIKASI ---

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
    let userId;

    if (usePostgres) {
      const inserted = await dbGet(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id',
        [displayName, normalizedEmail, passwordHash]
      );
      userId = inserted.id;
    } else {
      const inserted = await dbRun(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [displayName, normalizedEmail, passwordHash]
      );
      userId = inserted.id;
    }

    const userPayload = { id: userId, name: displayName, email: normalizedEmail };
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

// --- ENDPOINT RACIKAN FAVORIT ---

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

app.post('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const { title, recipeId, coffeeGrams, waterMl, milkMl, milkLabel, notes } = req.body;

    if (!title || !coffeeGrams || !waterMl) {
      return res.status(400).json({ message: 'Nama racikan dan takaran kopi/air wajib diisi.' });
    }

    const params = [
      req.user.id,
      title.trim(),
      recipeId || null,
      Number(coffeeGrams),
      Number(waterMl),
      Number(milkMl || 0),
      milkLabel || 'Susu',
      (notes || '').trim()
    ];

    let createdItem;
    if (usePostgres) {
      createdItem = await dbGet(
        `INSERT INTO favorite_brews
          (user_id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         RETURNING id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes, created_at`,
        params
      );
    } else {
      const inserted = await dbRun(
        `INSERT INTO favorite_brews
          (user_id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        params
      );
      createdItem = await dbGet(
        `SELECT id, title, recipe_id, coffee_grams, water_ml, milk_ml, milk_label, notes, created_at
         FROM favorite_brews WHERE id = ?`,
        [inserted.id]
      );
    }

    return res.status(201).json({
      message: 'Racikan berhasil disimpan ke favorit!',
      favorite: createdItem
    });
  } catch (error) {
    console.error('Error di POST /api/favorites:', error);
    return res.status(500).json({ message: 'Gagal menyimpan racikan favorit.' });
  }
});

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

app.listen(PORT, () => {
  console.log(`Server Brewpedia berjalan di http://localhost:${PORT}`);
});