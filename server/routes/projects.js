const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { getPool } = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

function parseImages(row) {
  if (!row) return null;
  const raw = row.images;
  if (Array.isArray(raw)) return { ...row, images: raw };
  try { return { ...row, images: JSON.parse(raw || '[]') }; } catch { return { ...row, images: [] }; }
}

// GET all projects
router.get('/', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query('SELECT * FROM projects ORDER BY createdAt DESC');
    res.json(rows.map(parseImages));
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener proyectos' });
  }
});

// GET single project
router.get('/:id', async (req, res) => {
  try {
    const db = getPool();
    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Proyecto no encontrado' });
    res.json(parseImages(rows[0]));
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener proyecto' });
  }
});

// POST create project (auth required)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const db = getPool();
    const { title, category, description, location, year, area, coverImage, images } = req.body;
    const id = uuidv4();

    await db.query(
      'INSERT INTO projects (id, title, category, description, location, year, area, coverImage, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, category || 'Residencial', description || '', location || '', year || '', area || '', coverImage || '', JSON.stringify(images || [])]
    );

    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [id]);
    res.status(201).json(parseImages(rows[0]));
  } catch (err) {
    res.status(500).json({ error: 'Error al crear proyecto' });
  }
});

// PUT update project (auth required)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const db = getPool();
    const [existing] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: 'Proyecto no encontrado' });

    const e = existing[0];
    const { title, category, description, location, year, area, coverImage, images } = req.body;

    const currentImages = Array.isArray(e.images) ? e.images : JSON.parse(e.images || '[]');

    await db.query(
      'UPDATE projects SET title=?, category=?, description=?, location=?, year=?, area=?, coverImage=?, images=? WHERE id=?',
      [
        title ?? e.title,
        category ?? e.category,
        description ?? e.description,
        location ?? e.location,
        year ?? e.year,
        area ?? e.area,
        coverImage ?? e.coverImage,
        JSON.stringify(images ?? currentImages),
        req.params.id,
      ]
    );

    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    res.json(parseImages(rows[0]));
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar proyecto' });
  }
});

// DELETE project (auth required)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = getPool();
    const [existing] = await db.query('SELECT id FROM projects WHERE id = ?', [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: 'Proyecto no encontrado' });

    await db.query('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.json({ message: 'Proyecto eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar proyecto' });
  }
});

module.exports = router;
