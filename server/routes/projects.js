import { Router } from 'express';
import db from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const projects = db.prepare(`
      SELECT p.*, 
        (SELECT COUNT(*) FROM activities a WHERE a.project_id = p.id AND a.completed = 1) as completed_tasks,
        (SELECT COUNT(*) FROM activities a WHERE a.project_id = p.id) as total_tasks
      FROM projects p
      ORDER BY p.priority ASC, p.created_at DESC
    `).all();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    const activities = db.prepare('SELECT * FROM activities WHERE project_id = ? ORDER BY created_at DESC').all(req.params.id);
    res.json({ ...project, activities });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { title, description, status, priority, progress, due_date } = req.body;
    if (!title?.trim()) return res.status(400).json({ error: 'Title is required' });
    const result = db.prepare(`
      INSERT INTO projects (title, description, status, priority, progress, due_date)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      title.trim(),
      description?.trim() || null,
      status || 'active',
      priority ?? 1,
      progress ?? 0,
      due_date || null
    );
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id', (req, res) => {
  try {
    const { title, description, status, priority, progress, due_date } = req.body;
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Project not found' });
    db.prepare(`
      UPDATE projects SET
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        progress = COALESCE(?, progress),
        due_date = COALESCE(?, due_date),
        updated_at = datetime('now')
      WHERE id = ?
    `).run(
      title ?? existing.title,
      description !== undefined ? description : existing.description,
      status ?? existing.status,
      priority ?? existing.priority,
      progress ?? existing.progress,
      due_date !== undefined ? due_date : existing.due_date,
      req.params.id
    );
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Project not found' });
    db.prepare('DELETE FROM activities WHERE project_id = ?').run(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
