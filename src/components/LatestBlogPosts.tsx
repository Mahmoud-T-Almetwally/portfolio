import { Link } from 'react-router-dom';
import { getBlogs } from '../utils/mdxUtils';

export default function LatestBlogPosts() {
  // Fetch blogs and slice to get only the 3 most recent
  const latestBlogs = getBlogs().slice(0, 3);

  return (
    <section id="blog" className="relative w-full bg-slate-bg py-24">
      {/* Container: Keeps everything aligned and prevents horizontal overflow */}
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="flex justify-between items-end mb-10 border-b border-slate-border pb-4">
          <h2 className="text-3xl font-bold">From the Blog</h2>
          <Link to="/blog" className="text-sm text-accent hover:text-accent-hover transition-colors">Read All</Link>
        </div>

        {latestBlogs.length > 0 ? (
          <div className="flex flex-col">
            {latestBlogs.map(({ slug, frontmatter }) => (
              <Link key={slug} to={`/blog/${slug}`} className="group flex flex-col sm:flex-row justify-between sm:items-center items-start py-5 border-b border-slate-border hover:bg-slate-card/50 transition-colors -mx-4 px-4 rounded-md gap-2 sm:gap-0">
                <h3 className="text-lg font-sans text-slate-200 group-hover:text-accent transition-colors leading-tight">{frontmatter.title}</h3>
                <span className="text-sm font-sans text-accent shrink-0">{frontmatter.date}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-card/30 rounded-md border border-slate-border border-dashed">
            <p className="text-slate-400">No recent blog posts found.</p>
          </div>
        )}
        
      </div>
    </section>
  );
}