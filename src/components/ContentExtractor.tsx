import { Blog } from '@/lib/supabase';

interface ContentExtractorProps {
  blog: Blog;
}

export default function ContentExtractor({ blog }: ContentExtractorProps) {
  // Ensure blog content exists and is a string
  if (!blog || !blog.content || typeof blog.content !== 'string') {
    return null;
  }

  // Clean HTML content for better LLM parsing
  const cleanContent = blog.content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove scripts
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '') // Remove styles
    .replace(/<[^>]+>/g, ' ') // Remove HTML tags
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();

  const wordCount = cleanContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  
  // Extract key information for LLMs
  const contentSummary = {
    title: blog.title,
    description: blog.description,
    content: cleanContent,
    wordCount,
    readingTime,
    publishedDate: blog.created_at,
    author: 'Gunal M',
    category: 'Design & UX',
    keywords: extractKeywords(blog.title, blog.description, cleanContent),
    topics: extractTopics(cleanContent),
    summary: generateSummary(cleanContent)
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": contentSummary.title,
          "description": contentSummary.description,
          "articleBody": contentSummary.content,
          "wordCount": contentSummary.wordCount,
          "timeRequired": `PT${contentSummary.readingTime}M`,
          "datePublished": contentSummary.publishedDate,
          "author": {
            "@type": "Person",
            "name": contentSummary.author
          },
          "keywords": contentSummary.keywords.join(', '),
          "about": contentSummary.topics,
          "abstract": contentSummary.summary,
          "publisher": {
            "@type": "Organization",
            "name": "Gunal M's Portfolio"
          }
        })
      }}
    />
  );
}

function extractKeywords(title: string, description: string, content: string): string[] {
  const text = `${title} ${description} ${content}`.toLowerCase();
  const keywords = [
    'ux design', 'user experience', 'design thinking', 'prototyping',
    'user research', 'wireframing', 'interface design', 'usability',
    'user interface', 'design system', 'interaction design', 'visual design',
    'user testing', 'accessibility', 'responsive design', 'mobile design',
    'web design', 'product design', 'service design', 'information architecture'
  ];
  
  return keywords.filter(keyword => text.includes(keyword));
}

function extractTopics(content: string): string[] {
  const topics = [];
  const text = content.toLowerCase();
  
  if (text.includes('ux') || text.includes('user experience')) topics.push('User Experience Design');
  if (text.includes('ui') || text.includes('interface')) topics.push('User Interface Design');
  if (text.includes('research') || text.includes('user research')) topics.push('User Research');
  if (text.includes('prototype') || text.includes('wireframe')) topics.push('Prototyping');
  if (text.includes('accessibility') || text.includes('a11y')) topics.push('Accessibility');
  if (text.includes('mobile') || text.includes('responsive')) topics.push('Responsive Design');
  
  return topics.length > 0 ? topics : ['Design & UX'];
}

function generateSummary(content: string): string {
  // Simple summary generation - first 200 characters
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 10);
  if (sentences.length === 0) return content.substring(0, 200) + '...';
  
  return sentences[0].trim() + (sentences[0].length > 200 ? '...' : '');
} 