import Link from 'next/link';
import Image from 'next/image';
import { Blog } from '@/lib/supabase';
import {
  MinimalCard,
  MinimalCardDescription,
  MinimalCardImage,
  MinimalCardTitle,
} from '@/components/ui/minimal-card';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  // Ensure blog content exists and is a string
  if (!blog || !blog.content || typeof blog.content !== 'string') {
    return null;
  }
  
  const readingTime = Math.ceil(blog.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200);
  
  return (
    <Link href={`/blogs/${blog.slug}`}>
      <article 
        className="w-full cursor-pointer"
        itemScope
        itemType="https://schema.org/BlogPosting"
      >
        <MinimalCard>
          <MinimalCardImage
            className="h-[320px]"
            src={
              blog.thumbnail_url ||
              blog.cover_image_url ||
              "/images/personal-work1.png"
            }
            alt={blog.title}
            itemProp="image"
          />
          <MinimalCardTitle itemProp="headline">
            {blog.title}
          </MinimalCardTitle>
          <MinimalCardDescription itemProp="description">
            {blog.description}
          </MinimalCardDescription>
          
          {/* Additional metadata for LLMs */}
          <div className="px-1 pb-2 text-xs text-gray-500 space-y-1">
            <time 
              dateTime={blog.created_at}
              itemProp="datePublished"
              className="block"
            >
              {new Date(blog.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </time>
            <div className="flex items-center justify-between">
              <span>{readingTime} min read</span>
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">
                Frontend Development
              </span>
            </div>
          </div>
        </MinimalCard>
      </article>
    </Link>
  );
} 