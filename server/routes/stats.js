import { Router } from 'express';
import db from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const projects = db.prepare('SELECT status, progress FROM projects').all();
    const total = projects.length;
    const active = projects.filter(p => p.status === 'active').length;
    const completed = projects.filter(p => p.status === 'completed').length;
    const planned = projects.filter(p => p.status === 'planned').length;
    const avgProgress = total ? Math.round(projects.reduce((s, p) => s + p.progress, 0) / total) : 0;
    res.json({
      totalProjects: total,
      activeProjects: active,
      completedProjects: completed,
      plannedProjects: planned,
      averageProgress: avgProgress,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
