/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ReactNode } from 'react'
  
  // This matches the remark-mdx-frontmatter configuration
  export const frontmatter: {
    title: string;
    description: string;
    date: string;
    tags?: string[];
    readTime?: string;
    [key: string]: any;
  }
  
  const content: (props: any) => ReactNode
  export default content
}