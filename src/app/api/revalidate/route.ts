import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    const { slug } = await request.json();

    if (!slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    // Revalidate the specific blog page
    revalidatePath(`/blogs/${slug}`);
    
    // Also revalidate the blogs listing page
    revalidatePath('/blogs');
    
    // Revalidate the blog management page
    revalidatePath('/blog-manage');
    
    // Revalidate the sitemap
    revalidatePath('/sitemap.xml');
    
    // Revalidate the personal works page
    revalidatePath('/personal-works');

    return NextResponse.json({ 
      success: true, 
      message: `Revalidated blog: ${slug}` 
    });
  } catch (error) {
    console.error('Revalidation error:', error);
    return NextResponse.json({ error: 'Revalidation failed' }, { status: 500 });
  }
} 