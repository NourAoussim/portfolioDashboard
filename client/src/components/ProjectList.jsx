import ProjectCard from './ProjectCard';

export default function ProjectList({ projects, onEdit, onRefresh }) {
  if (!projects?.length) {
    return (
      <div className="rounded-2xl border border-surface-600/50 bg-surface-800/40 backdrop-blur-sm p-12 text-center animate-fade-in">
        <p className="text-surface-500 font-body">No projects yet. Create one to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display text-lg font-semibold text-white/90">Projects</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            onEdit={onEdit}
            onRefresh={onRefresh}
            style={{ animationDelay: `${i * 0.06}s` }}
          />
        ))}
      </div>
    </div>
  );
}
