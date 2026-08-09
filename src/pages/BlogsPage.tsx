import { Link } from 'react-router-dom';
import { getBlogs } from '../utils/mdxUtils';

export default function BlogsPage() {
  const blogs = getBlogs();

  return (
    <div className="relative max-w-4xl mx-auto px-6 pt-32 pb-24 min-h-screen">
      <header className="mb-16 border-b border-slate-border pb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
        <p className="text-lg text-slate-400">Writing about Artificial Intelligence, Web Development, and Engineering leadership.</p>
      </header>

      <div className="flex flex-col gap-8">
        {blogs.length > 0 ? (
        <div className="flex flex-col gap-8">
          {blogs.map(({ slug, frontmatter }) => (
            <Link key={slug} to={`/blog/${slug}`} className="group block bg-slate-card p-8 rounded-xl border border-slate-border hover:border-accent transition-all">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <h2 className="text-2xl font-bold text-slate-100 group-hover:text-accent transition-colors">{frontmatter.title}</h2>
                <time className="text-sm font-mono text-slate-500 shrink-0">{frontmatter.date}</time>
              </div>
              <p className="text-slate-400 mb-6 leading-relaxed max-w-2xl">{frontmatter.description}</p>
              <span className="inline-flex items-center text-accent text-sm font-medium">
                Read article <span className="ml-2 transition-transform group-hover:translate-x-2">→</span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-slate-card rounded-xl border border-slate-border">
          <h2 className="text-xl font-bold text-slate-200 mb-2">No blog posts found</h2>
          <p className="text-slate-400">I'm currently working on some new articles. Check back soon!</p>
        </div>
      )}
      </div>
    </div>
  );
}