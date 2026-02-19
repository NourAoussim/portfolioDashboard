import { useState, useEffect } from 'react';
import { api } from './api';
import Layout from './components/Layout';
import StatsCards from './components/StatsCards';
import ProjectList from './components/ProjectList';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalProject, setModalProject] = useState(null);
  const [isCreate, setIsCreate] = useState(false);

  const fetchData = async () => {
    try {
      setError(null);
      const [statsRes, projectsRes] = await Promise.all([
        api.getStats(),
        api.getProjects(),
      ]);
      setStats(statsRes);
      setProjects(projectsRes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setIsCreate(true);
    setModalProject({
      title: '',
      description: '',
      status: 'active',
      priority: 1,
      progress: 0,
      due_date: '',
    });
  };

  const handleEdit = (project) => {
    setIsCreate(false);
    setModalProject({ ...project });
  };

  const handleCloseModal = () => {
    setModalProject(null);
    setIsCreate(false);
  };

  const handleSave = async (data) => {
    try {
      if (isCreate) {
        await api.createProject(data);
      } else {
        await api.updateProject(modalProject.id, data);
      }
      handleCloseModal();
      fetchData();
    } catch (err) {
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await api.deleteProject(id);
      handleCloseModal();
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout>
      {loading ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <p className="text-surface-500 font-body">Loading dashboard...</p>
          </div>
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-6 text-center">
          <p className="text-red-400 font-medium">Could not load data</p>
          <p className="text-surface-500 text-sm mt-1">{error}</p>
          <p className="text-sm mt-2">Ensure the API is running on port 3001.</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Portfolio Dashboard
              </h1>
              <p className="text-surface-500 mt-1 font-body">
                Track and manage your projects
              </p>
            </div>
            <button
              onClick={handleCreate}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-surface-900 font-semibold hover:bg-accent-hover transition-all shadow-glow hover:shadow-[0_0_50px_-10px_rgba(0,212,170,0.4)]"
            >
              <span className="text-lg">+</span> New Project
            </button>
          </div>

          {stats && <StatsCards stats={stats} />}
          <ProjectList
            projects={projects}
            onEdit={handleEdit}
            onRefresh={fetchData}
          />

          {modalProject && (
            <ProjectModal
              project={modalProject}
              isCreate={isCreate}
              onClose={handleCloseModal}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </Layout>
  );
}
