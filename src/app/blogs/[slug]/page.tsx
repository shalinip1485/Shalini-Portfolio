import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { supabase, Blog } from '@/lib/supabase';
import { decodeHtmlEntitiesServer } from '@/lib/utils';
import RecentBlogs from './RecentBlogs';
import StructuredData from '@/components/StructuredData';
import BlogContent from '@/components/BlogContent';
import ContentExtractor from '@/components/ContentExtractor';
import { BackButton } from '@/components/ui/back-button';

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  try {
    const { data: blogs } = await supabase
      .from('blogs')
      .select('slug');

    return blogs?.map((blog) => ({
      slug: blog.slug,
    })) || [];
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const { data: blog } = await supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .single();

    if (!blog) {
      return {
        title: 'Blog Post Not Found',
        description: 'The requested blog post could not be found.',
      };
    }

    return {
      title: `${blog.title} | Gunal M's Blog`,
      description: blog.description,
      openGraph: {
        title: blog.title,
        description: blog.description,
        type: 'article',
        images: [
          {
            url: blog.cover_image_url || blog.thumbnail_url || '/og-image.jpg',
            width: 1200,
            height: 630,
            alt: blog.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: blog.title,
        description: blog.description,
        images: [blog.cover_image_url || blog.thumbnail_url || '/og-image.jpg'],
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Blog Post Not Found',
      description: 'The requested blog post could not be found.',
    };
  }
}

// Fetch blog data with cache busting
async function getBlog(slug: string): Promise<Blog | null> {
  // Add cache busting to ensure fresh data
  const timestamp = Date.now();
  const { data: blog, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !blog) {
    return null;
  }

  // Decode HTML entities in content if they exist
  if (blog.content) {
    blog.content = decodeHtmlEntitiesServer(blog.content);
  }

  return blog;
}

// Force dynamic rendering to ensure fresh content
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  // Ensure blog has required properties
  if (!blog.title || !blog.content) {
    notFound();
  }

  const baseUrl = 'https://gunalm.in';

  return (
    <>
      {/* Structured Data for LLMs */}
      <StructuredData blog={blog} baseUrl={baseUrl} />
      <ContentExtractor blog={blog} />
      
      <div className="w-full py-4 sm:py-8 lg:py-12">
        <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">
          <main itemScope itemType="https://schema.org/BlogPosting">
            {/* Cover Image */}
            {blog.cover_image_url && (
              <Image
                src={blog.cover_image_url}
                alt={blog.title}
                width={1600}
                height={900}
                className="w-full h-auto rounded-lg"
                priority
                itemProp="image"
              />
            )}

            {/* Article Title */}
            <h1 
              className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mt-8 sm:mt-12 lg:mt-16 font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-left mb-4 sm:mb-6 lg:mb-8'
              itemProp="headline"
            >
              {blog.title}
            </h1>

            {/* Article Description */}
            {blog.description && (
              <p 
                className='mx-auto mt-0 max-w-7xl px-4 sm:px-6 lg:px-12 leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 lg:mb-6'
                itemProp="description"
              >
                {blog.description}
              </p>
            )}

            {/* Article Content */}
            <BlogContent blog={blog} />

            {/* Related Articles */}
            <section className="mt-16">
              <h2 className='mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:px-12 mt-2 max-w-7xl px-4 sm:px-6 lg:px-12 mt-12 sm:mt-14 lg:mt-16 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>
                More Good Stuff
              </h2>
              
              <div className='mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:px-12'>
                <RecentBlogs currentSlug={blog.slug} />
              </div>
            </section>
          </main>
        </div>
      </div>
      
      {/* Back Button - Sticky at bottom */}
      <BackButton />
    </>
  );
}