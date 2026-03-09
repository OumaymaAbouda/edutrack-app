const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'studentsdb',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'secret123',
});

async function initDB() {
  let retries = 10;
  while (retries > 0) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS students (
          id         SERIAL PRIMARY KEY,
          name       VARCHAR(100) NOT NULL,
          email      VARCHAR(150) UNIQUE NOT NULL,
          major      VARCHAR(100) NOT NULL,
          year       INTEGER NOT NULL CHECK (year BETWEEN 1 AND 5),
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);
      console.log('✅ Database initialized');
      return;
    } catch (err) {
      retries--;
      console.log('⏳ Waiting for DB... (' + retries + ' retries left)');
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  throw new Error('Could not connect to database');
}

app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/students', async (req, res) => {
  const { name, email, major, year } = req.body;
  if (!name || !email || !major || !year)
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  try {
    const result = await pool.query(
      'INSERT INTO students (name, email, major, year) VALUES ($1, $2, $3, $4) RETURNING *',
      [name.trim(), email.trim(), major, parseInt(year)]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') res.status(409).json({ error: 'Cet email existe déjà' });
    else res.status(500).json({ error: err.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM students WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Étudiant non trouvé' });
    res.json({ message: 'Étudiant supprimé', student: result.rows[0] });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/stats', async (req, res) => {
  try {
    const total   = await pool.query('SELECT COUNT(*) as count FROM students');
    const byYear  = await pool.query('SELECT year, COUNT(*) as count FROM students GROUP BY year ORDER BY year');
    const byMajor = await pool.query('SELECT major, COUNT(*) as count FROM students GROUP BY major ORDER BY count DESC LIMIT 6');
    const latest  = await pool.query('SELECT name, major FROM students ORDER BY created_at DESC LIMIT 3');
    res.json({ total: parseInt(total.rows[0].count), byYear: byYear.rows, byMajor: byMajor.rows, latest: latest.rows });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

initDB().then(() => {
  app.listen(3001, () => console.log('🚀 Backend running on port 3001'));
}).catch(err => { console.error('Fatal:', err); process.exit(1); });
