import { useParams, Link, Navigate } from 'react-router-dom';
import { getBlogBySlug } from '../utils/mdxUtils';
import { FaArrowLeft as ArrowLeft } from 'react-icons/fa';

export default function BlogTemplate() {
  const { slug } = useParams<{ slug: string }>();
  const blog = slug ? getBlogBySlug(slug) : null;

  if (!blog) return <Navigate to="/blog" />;

  const { Content, frontmatter } = blog;

  return (
    <article className="relative max-w-3xl mx-auto px-6 pt-32 pb-24 min-h-screen">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent transition-colors mb-10">
        <ArrowLeft size={14} /> Back to Blog
      </Link>
      
      <header className="mb-12 border-b border-slate-border pb-8 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{frontmatter.title}</h1>
        <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-slate-400">
          <time>{frontmatter.date}</time>
          {frontmatter.readTime && (
            <>
              <span>•</span>
              <span>{frontmatter.readTime}</span>
            </>
          )}
        </div>
      </header>

      <div className="prose prose-invert prose-lg max-w-none prose-headings:text-slate-100 prose-a:text-accent hover:prose-a:text-accent-hover prose-blockquote:border-accent prose-blockquote:bg-accent/5 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-img:rounded-xl prose-pre:bg-slate-card prose-pre:border prose-pre:border-slate-border">
        <Content />
      </div>
    </article>
  );
}