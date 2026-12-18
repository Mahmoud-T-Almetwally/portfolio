import { Link } from 'react-router-dom';
import { getProjects } from '../utils/mdxUtils';

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 min-h-screen">
      <header className="mb-16 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">All Projects</h1>
        <p className="text-lg text-slate-400">A collection of my work in AI, full-stack development, and open-source contributions.</p>
      </header>

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ slug, frontmatter }) => (
            <Link key={slug} to={`/projects/${slug}`} className="bg-slate-card p-6 rounded-lg border border-slate-border hover:border-accent transition-all group flex flex-col h-full shadow-xl hover:shadow-accent/5 hover:-translate-y-1">
              <div className="bg-slate-bg/50 h-40 rounded-md mb-6 flex items-center justify-center text-slate-600 w-full overflow-hidden border border-slate-border/50">
                {frontmatter.preview ? (
                  <img src={frontmatter.preview} alt={`${frontmatter.title} preview`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                ) : (
                  <span className="font-mono text-xs tracking-widest">{frontmatter.title}</span>
                )}
              </div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{frontmatter.title}</h2>
              <p className="text-slate-400 text-sm mb-6 flex-grow">{frontmatter.description}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-border/50">
                <span className="text-xs font-mono text-slate-500">{frontmatter.date}</span>
                <span className="text-accent text-sm font-medium group-hover:translate-x-1 transition-transform">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-slate-card rounded-lg border border-slate-border">
          <h2 className="text-xl font-bold text-slate-200 mb-2">No projects found</h2>
          <p className="text-slate-400">Check back later for updates to my portfolio.</p>
        </div>
      )}
    </div>
  );
}