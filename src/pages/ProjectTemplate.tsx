import { useParams, Link, Navigate } from 'react-router-dom';
import { getProjectBySlug } from '../utils/mdxUtils';
import { FaArrowLeft as ArrowLeft, FaExternalLinkAlt as ExternalLink, FaGithub as Github } from 'react-icons/fa';

export default function ProjectTemplate() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : null;

  if (!project) return <Navigate to="/projects" />;

  const { Content, frontmatter } = project;

  return (
    <article className="relative max-w-4xl mx-auto px-6 pt-32 pb-24 min-h-screen">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent transition-colors mb-10">
        <ArrowLeft size={14} /> Back to Projects
      </Link>
      
      <header className="mb-12 border-b border-slate-border pb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{frontmatter.title}</h1>
        <p className="text-xl text-slate-400 mb-6">{frontmatter.description}</p>
        
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <time className="text-slate-500">{frontmatter.date}</time>
          {frontmatter.tags && (
            <div className="flex flex-wrap gap-2">
              {frontmatter.tags.map((tag: string) => (
                <span key={tag} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {(frontmatter.liveUrl || frontmatter.repoUrl) && (
          <div className="flex flex-wrap gap-4 mt-6">
            {frontmatter.liveUrl && (
              <a
                href={frontmatter.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
            {frontmatter.repoUrl && (
              <a
                href={frontmatter.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-slate-border hover:border-accent text-slate-200 hover:text-accent px-5 py-2.5 rounded-lg font-medium transition-colors"
              >
                <Github size={14} /> Source Code
              </a>
            )}
          </div>
        )}
      </header>

      <div className="prose prose-invert prose-lg max-w-none prose-headings:text-slate-100 prose-a:text-accent hover:prose-a:text-accent-hover prose-img:rounded-xl prose-pre:bg-slate-card prose-pre:border prose-pre:border-slate-border">
        <Content />
      </div>
    </article>
  );
}