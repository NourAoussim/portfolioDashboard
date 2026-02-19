const statConfig = [
  {
    key: 'totalProjects',
    label: 'Total Projects',
    value: (s) => s.totalProjects,
    icon: '◈',
    color: 'text-accent',
    bg: 'bg-accent-muted',
  },
  {
    key: 'activeProjects',
    label: 'Active',
    value: (s) => s.activeProjects,
    icon: '●',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    key: 'completedProjects',
    label: 'Completed',
    value: (s) => s.completedProjects,
    icon: '✓',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    key: 'averageProgress',
    label: 'Avg. Progress',
    value: (s) => `${s.averageProgress}%`,
    icon: '%',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
];

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {statConfig.map(({ key, label, value, icon, color, bg }, i) => (
        <div
          key={key}
          className="rounded-2xl border border-surface-600/50 bg-surface-800/60 backdrop-blur-sm p-5 animate-slide-up shadow-card hover:border-surface-500/50 transition-colors"
          style={{ animationDelay: `${i * 0.05}s` }}
        >
          <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center text-lg ${color} mb-3`}>
            {icon}
          </div>
          <p className="text-2xl font-display font-bold text-white">{value(stats)}</p>
          <p className="text-sm text-surface-500 font-body mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}
