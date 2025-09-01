import { Blog } from '@/lib/supabase';
import { decodeHtmlEntitiesServer } from '@/lib/utils';

interface BlogContentProps {
  blog: Blog;
}

export default function BlogContent({ blog }: BlogContentProps) {
  // Ensure content is properly decoded
  const decodedContent = blog.content ? decodeHtmlEntitiesServer(blog.content) : '';
  return (
    <article className="prose mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:px-12">
      {/* Article Header */}
      <header className="mb-8">
        <time 
          dateTime={blog.created_at}
          className="text-sm text-gray-500 block mb-4"
        >
          Published on {new Date(blog.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        
        <div className="mb-6">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Frontend Development
          </span>
        </div>
      </header>

      {/* Article Content */}
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: decodedContent }}
        itemScope
        itemType="https://schema.org/Article"
      />

      {/* Article Footer */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            <span>Written by </span>
            <span itemProp="author" itemScope itemType="https://schema.org/Person">
              <span itemProp="name">Gunal M</span>
            </span>
          </div>
          <div>
            <span>Reading time: </span>
            <span>{Math.ceil(blog.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200)} min read</span>
          </div>
        </div>
      </footer>
    </article>
  );
} 