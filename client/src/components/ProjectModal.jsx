import { useState } from 'react';

export default function ProjectModal({ project, isCreate, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({
    title: project.title || '',
    description: project.description || '',
    status: project.status || 'active',
    priority: project.priority ?? 1,
    progress: project.progress ?? 0,
    due_date: project.due_date ? project.due_date.slice(0, 10) : '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'priority' || name === 'progress' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    setSaving(true);
    try {
      await onSave({
        ...form,
        due_date: form.due_date || null,
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-surface-600 bg-surface-800 shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-surface-600">
          <h2 className="font-display text-xl font-bold text-white">
            {isCreate ? 'New Project' : 'Edit Project'}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-2 text-sm text-red-400">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-surface-400 mb-1.5">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white placeholder-surface-500 focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
              placeholder="Project name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-400 mb-1.5">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white placeholder-surface-500 focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
              placeholder="Brief description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-400 mb-1.5">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value="active">Active</option>
                <option value="planned">Planned</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-400 mb-1.5">Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value={1}>High</option>
                <option value={2}>Medium</option>
                <option value={3}>Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-400 mb-1.5">Progress %</label>
              <input
                type="number"
                name="progress"
                min={0}
                max={100}
                value={form.progress}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-400 mb-1.5">Due Date</label>
              <input
                type="date"
                name="due_date"
                value={form.due_date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-surface-700 border border-surface-600 text-white focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div>
              {!isCreate && (
                <button
                  type="button"
                  onClick={() => onDelete(project.id)}
                  className="text-sm text-red-400 hover:text-red-300 transition-colors"
                >
                  Delete project
                </button>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-surface-600 text-surface-400 hover:bg-surface-700 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-accent text-surface-900 font-semibold hover:bg-accent-hover disabled:opacity-50 transition-colors"
              >
                {saving ? 'Saving...' : isCreate ? 'Create' : 'Save'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
