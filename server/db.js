import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, 'data.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'active',
    priority INTEGER DEFAULT 1,
    progress INTEGER DEFAULT 0,
    due_date TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER,
    title TEXT NOT NULL,
    type TEXT DEFAULT 'task',
    completed INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (project_id) REFERENCES projects(id)
  );

  CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
  CREATE INDEX IF NOT EXISTS idx_activities_project ON activities(project_id);
`);

// Seed initial data if empty
const projectCount = db.prepare('SELECT COUNT(*) as c FROM projects').get();
if (projectCount.c === 0) {
  const insert = db.prepare(`
    INSERT INTO projects (title, description, status, priority, progress, due_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insert.run('Portfolio Website', 'Showcase projects and skills with a modern design', 'active', 1, 75, '2025-03-15');
  insert.run('API Integration', 'RESTful API with authentication and rate limiting', 'active', 2, 40, '2025-04-01');
  insert.run('Dashboard Analytics', 'Real-time metrics and data visualization', 'completed', 1, 100, '2025-02-01');
  insert.run('Mobile App Prototype', 'Cross-platform MVP with React Native', 'planned', 3, 0, '2025-05-01');
}

export default db;
