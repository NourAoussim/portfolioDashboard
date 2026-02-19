import { useState } from 'react';
import { api } from '../api';

const statusColors = {
  active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  completed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  planned: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
};

export default function ProjectCard({ project, onEdit, onRefresh, style }) {
  const [updating, setUpdating] = useState(false);
  const statusClass = statusColors[project.status] || statusColors.active;

  const handleProgressClick = async (e) => {
    e.stopPropagation();
    if (updating || project.progress >= 100) return;
    const next = Math.min(100, project.progress + 25);
    setUpdating(true);
    try {
      await api.updateProject(project.id, { progress: next });
      onRefresh();
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div
      onClick={() => onEdit(project)}
      className="group rounded-2xl border border-surface-600/50 bg-surface-800/60 backdrop-blur-sm p-5 shadow-card hover:border-accent/30 hover:shadow-glow transition-all duration-300 cursor-pointer animate-slide-up"
      style={style}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-display font-semibold text-white group-hover:text-accent transition-colors line-clamp-1">
          {project.title}
        </h3>
        <span className={`shrink-0 text-xs font-medium px-2 py-1 rounded-lg border ${statusClass}`}>
          {project.status}
        </span>
      </div>
      {project.description && (
        <p className="text-sm text-surface-500 font-body line-clamp-2 mb-4">
          {project.description}
        </p>
      )}
      <div className="flex items-center gap-3">
        <button
          onClick={handleProgressClick}
          disabled={updating || project.progress >= 100}
          className="flex-1 h-2 rounded-full bg-surface-600 overflow-hidden"
          title="Click to add 25% progress"
        >
          <div
            className="h-full bg-gradient-to-r from-accent to-accent-hover transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          />
        </button>
        <span className="text-sm font-medium text-surface-400 w-10 text-right">
          {project.progress}%
        </span>
      </div>
      {project.due_date && (
        <p className="text-xs text-surface-500 mt-2 font-body">
          Due {new Date(project.due_date).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
