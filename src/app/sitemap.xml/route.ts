import { supabase } from '@/lib/supabase';

// Force dynamic rendering
export const dynamic = 'force-dynamic';

// Add revalidation tag
export const revalidate = 0;

export async function GET() {
    const baseUrl = 'https://gunalm.in'; // Replace with your real domain
  
    // Static routes with their metadata
    const staticRoutes = [
        { path: '', priority: '1.0', changefreq: 'weekly' },
        { path: 'about', priority: '0.8', changefreq: 'monthly' },
        { path: 'contact-us', priority: '0.7', changefreq: 'monthly' },
        { path: 'blogs', priority: '0.9', changefreq: 'weekly' },
    ];
  
    // Fetch all blog posts from Supabase
    let blogRoutes: Array<{ path: string; lastmod: string; priority: string; changefreq: string }> = [];
    try {
        const { data: blogs } = await supabase
            .from('blogs')
            .select('slug, created_at')
            .order('created_at', { ascending: false });
        
        if (blogs) {
            blogRoutes = blogs.map(blog => ({
                path: `blogs/${blog.slug}`,
                lastmod: new Date(blog.created_at).toISOString().split('T')[0],
                priority: '0.8',
                changefreq: 'monthly'
            }));
        }
    } catch (error) {
        console.error('Error fetching blogs for sitemap:', error);
    }
  
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes
    .map((route) => `<url><loc>${baseUrl}/${route.path}</loc><priority>${route.priority}</priority><changefreq>${route.changefreq}</changefreq></url>`)
    .join('\n')}
${blogRoutes
    .map((route) => `<url><loc>${baseUrl}/${route.path}</loc><lastmod>${route.lastmod}</lastmod><priority>${route.priority}</priority><changefreq>${route.changefreq}</changefreq></url>`)
    .join('\n')}
</urlset>`;
  
    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  }
  