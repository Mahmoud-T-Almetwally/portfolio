import { Link } from 'react-router-dom';
import { getProjects } from '../utils/mdxUtils';

export default function LatestProjects() {
  // Fetch projects and slice to get only the 3 most recent
  const latestProjects = getProjects().slice(0, 3);

  return (
    <section id="projects" className="relative w-full pb-24">
      
      <div className="absolute top-0 left-0 w-full h-40 md:h-72 bg-gradient-to-b from-transparent to-slate-bg z-0 pointer-events-none" />
      
      <div className="absolute top-40 md:top-72 left-0 w-full bottom-0 bg-slate-bg z-0 pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-40 md:pt-72">
        <div className="flex justify-between items-end mb-10 border-b border-slate-border pb-4">
          <h2 className="text-3xl font-bold">Latest Projects</h2>
          <Link to="/projects" className="text-sm text-accent hover:text-accent-hover transition-colors">View All</Link>
        </div>
        
        {latestProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestProjects.map(({ slug, frontmatter }) => (
              <Link key={slug} to={`/projects/${slug}`} className="bg-slate-card p-6 rounded-lg border border-slate-border hover:border-accent transition-all group flex flex-col h-full shadow-xl hover:shadow-accent/5 hover:-translate-y-1">
                <div className="bg-slate-bg/50 h-32 rounded-md mb-4 flex items-center justify-center text-slate-600 w-full overflow-hidden border border-slate-border/50">
                  {frontmatter.preview ? (
                    <img src={frontmatter.preview} alt={`${frontmatter.title} preview`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  ) : (
                    <span className="font-mono text-xs tracking-widest">{frontmatter.title}</span>
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">{frontmatter.title}</h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow">{frontmatter.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-border/50">
                  <span className="text-xs text-slate-500">{frontmatter.date}</span>
                  <span className="text-accent text-sm font-medium group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-card/50 rounded-lg border border-slate-border border-dashed">
            <p className="text-slate-400">No recent projects found.</p>
          </div>
        )}
      </div>
    </section>
  );
}