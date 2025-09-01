import { Blog } from '@/lib/supabase';

interface StructuredDataProps {
  blog: Blog;
  baseUrl: string;
}

export default function StructuredData({ blog, baseUrl }: StructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.description,
    "image": blog.cover_image_url || blog.thumbnail_url,
    "author": {
      "@type": "Person",
      "name": "Gunal M",
      "url": baseUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": "Gunal M's Portfolio",
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/images/personal-work1.png`
      }
    },
    "datePublished": blog.created_at,
    "dateModified": blog.created_at,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${baseUrl}/blogs/${blog.slug}`
    },
    "url": `${baseUrl}/blogs/${blog.slug}`,
    "articleBody": blog.content.replace(/<[^>]*>/g, ''), // Strip HTML tags for clean text
    "wordCount": blog.content.replace(/<[^>]*>/g, '').split(/\s+/).length,
    "keywords": extractKeywords(blog.title, blog.description),
    "articleSection": "Design & UX",
    "inLanguage": "en-US",
    "isAccessibleForFree": true,
    "license": "https://creativecommons.org/licenses/by/4.0/"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

function extractKeywords(title: string, description: string): string[] {
  const text = `${title} ${description}`.toLowerCase();
  const commonKeywords = [
    'ux design', 'user experience', 'design thinking', 'prototyping',
    'user research', 'wireframing', 'interface design', 'usability',
    'user interface', 'design system', 'interaction design', 'visual design'
  ];
  
  return commonKeywords.filter(keyword => text.includes(keyword));
} 