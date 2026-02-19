export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-surface-900">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(0,212,170,0.12),transparent)] pointer-events-none" />
      <header className="relative border-b border-surface-700/50 bg-surface-900/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="/" className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">N</span>
            Nexus
          </a>
          <nav className="flex items-center gap-6 text-sm">
            <span className="text-surface-500 font-body">Full-Stack Portfolio</span>
          </nav>
        </div>
      </header>
      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
      <footer className="relative border-t border-surface-700/50 mt-16 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-surface-500 text-sm font-body">
          Built with React, Express & SQLite — Portfolio piece
        </div>
      </footer>
    </div>
  );
}
