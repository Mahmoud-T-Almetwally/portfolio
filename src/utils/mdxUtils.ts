import type { ComponentType } from 'react';

export interface Frontmatter {
  title: string;
  description: string;
  date: string;
  tags?: string[];
  readTime?: string;
  [key: string]: any;
}

export interface ContentItem {
  slug: string;
  frontmatter: Frontmatter;
  Content: ComponentType;
}

// Eagerly load all MDX files
const projectFiles = import.meta.glob('../content/projects/*.mdx', { eager: true });
const blogFiles = import.meta.glob('../content/blogs/*.mdx', { eager: true });

function parseFiles(files: Record<string, any>): ContentItem[] {
  return Object.entries(files).map(([path, module]) => {
    const slug = path.split('/').pop()?.replace('.mdx', '') || '';
    
    return {
      slug,
      frontmatter: module.frontmatter as Frontmatter,
      Content: module.default as ComponentType,
    };
  }).sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());
}

export const getProjects = () => parseFiles(projectFiles);
export const getBlogs = () => parseFiles(blogFiles);

export const getProjectBySlug = (slug: string) => getProjects().find(p => p.slug === slug);
export const getBlogBySlug = (slug: string) => getBlogs().find(b => b.slug === slug);