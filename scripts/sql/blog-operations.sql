-- =====================================================
-- Blog Operations and Queries
-- =====================================================
-- 
-- Common SQL operations for blog management
-- Use these queries in your Supabase SQL editor or API calls
--
-- Features:
-- ✅ CRUD operations
-- ✅ Search and filtering
-- ✅ Analytics and statistics
-- ✅ Category management
-- ✅ Comment management
-- =====================================================

-- =====================================================
-- BASIC CRUD OPERATIONS
-- =====================================================

-- 1. CREATE - Insert a new blog post
INSERT INTO blogs (
    slug, 
    title, 
    description, 
    content, 
    thumbnail_url, 
    cover_image_url, 
    published, 
    featured, 
    tags,
    meta_title,
    meta_description
) VALUES (
    'your-blog-slug',
    'Your Blog Title',
    'Your blog description',
    '<h1>Your Content</h1><p>Your blog content here...</p>',
    'https://your-storage.com/thumbnail.jpg',
    'https://your-storage.com/cover.jpg',
    false, -- Set to true when ready to publish
    false, -- Set to true to feature this post
    ARRAY['tag1', 'tag2', 'tag3'],
    'SEO Title for Search Engines',
    'SEO description for search engines'
);

-- 2. READ - Get all published blogs
SELECT 
    id,
    slug,
    title,
    description,
    thumbnail_url,
    cover_image_url,
    view_count,
    reading_time,
    tags,
    created_at,
    updated_at
FROM blogs 
WHERE published = true 
ORDER BY created_at DESC;

-- 3. READ - Get a specific blog by slug
SELECT 
    *,
    calculate_reading_time(content) as calculated_reading_time
FROM blogs 
WHERE slug = 'your-blog-slug' 
AND published = true;

-- 4. UPDATE - Update a blog post
UPDATE blogs 
SET 
    title = 'Updated Title',
    description = 'Updated description',
    content = '<h1>Updated Content</h1>',
    thumbnail_url = 'https://new-thumbnail.jpg',
    cover_image_url = 'https://new-cover.jpg',
    tags = ARRAY['updated', 'tags'],
    published = true,
    featured = false
WHERE slug = 'your-blog-slug';

-- 5. DELETE - Delete a blog post
DELETE FROM blogs WHERE slug = 'your-blog-slug';

-- =====================================================
-- SEARCH AND FILTERING
-- =====================================================

-- Search blogs by title or description (full-text search)
SELECT 
    id,
    slug,
    title,
    description,
    thumbnail_url,
    created_at,
    view_count
FROM blogs 
WHERE published = true 
AND (
    title ILIKE '%search term%' 
    OR description ILIKE '%search term%'
    OR content ILIKE '%search term%'
)
ORDER BY created_at DESC;

-- Search blogs by tags
SELECT 
    id,
    slug,
    title,
    description,
    thumbnail_url,
    created_at
FROM blogs 
WHERE published = true 
AND 'design' = ANY(tags)
ORDER BY created_at DESC;

-- Get featured blogs
SELECT 
    id,
    slug,
    title,
    description,
    thumbnail_url,
    created_at
FROM blogs 
WHERE published = true 
AND featured = true
ORDER BY created_at DESC;

-- Get blogs by date range
SELECT 
    id,
    slug,
    title,
    description,
    created_at
FROM blogs 
WHERE published = true 
AND created_at BETWEEN '2024-01-01' AND '2024-12-31'
ORDER BY created_at DESC;

-- =====================================================
-- CATEGORY OPERATIONS
-- =====================================================

-- Get all categories
SELECT 
    id,
    name,
    slug,
    description,
    color,
    created_at
FROM blog_categories 
ORDER BY name;

-- Get blogs with their categories
SELECT 
    b.id,
    b.slug,
    b.title,
    b.description,
    b.thumbnail_url,
    b.created_at,
    ARRAY_AGG(c.name) as categories
FROM blogs b
LEFT JOIN blog_category_relations bcr ON b.id = bcr.blog_id
LEFT JOIN blog_categories c ON bcr.category_id = c.id
WHERE b.published = true
GROUP BY b.id
ORDER BY b.created_at DESC;

-- Get blogs by category
SELECT 
    b.id,
    b.slug,
    b.title,
    b.description,
    b.thumbnail_url,
    b.created_at
FROM blogs b
JOIN blog_category_relations bcr ON b.id = bcr.blog_id
JOIN blog_categories c ON bcr.category_id = c.id
WHERE b.published = true 
AND c.slug = 'design'
ORDER BY b.created_at DESC;

-- Add a category to a blog
INSERT INTO blog_category_relations (blog_id, category_id)
SELECT 
    b.id,
    c.id
FROM blogs b, blog_categories c
WHERE b.slug = 'your-blog-slug' 
AND c.slug = 'design';

-- Remove a category from a blog
DELETE FROM blog_category_relations 
WHERE blog_id = (SELECT id FROM blogs WHERE slug = 'your-blog-slug')
AND category_id = (SELECT id FROM blog_categories WHERE slug = 'design');

-- =====================================================
-- ANALYTICS AND STATISTICS
-- =====================================================

-- Get blog statistics
SELECT 
    COUNT(*) as total_blogs,
    COUNT(*) FILTER (WHERE published = true) as published_blogs,
    COUNT(*) FILTER (WHERE featured = true) as featured_blogs,
    SUM(view_count) as total_views,
    AVG(view_count) as avg_views_per_blog,
    MAX(view_count) as most_viewed_blog_views
FROM blogs;

-- Get most viewed blogs
SELECT 
    slug,
    title,
    view_count,
    created_at
FROM blogs 
WHERE published = true 
ORDER BY view_count DESC 
LIMIT 10;

-- Get recent blogs
SELECT 
    slug,
    title,
    description,
    thumbnail_url,
    created_at
FROM blogs 
WHERE published = true 
ORDER BY created_at DESC 
LIMIT 5;

-- Get blogs by month (for analytics)
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as blogs_published
FROM blogs 
WHERE published = true 
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- =====================================================
-- COMMENT OPERATIONS
-- =====================================================

-- Get approved comments for a blog
SELECT 
    id,
    author_name,
    content,
    created_at
FROM blog_comments 
WHERE blog_id = (SELECT id FROM blogs WHERE slug = 'your-blog-slug')
AND approved = true
ORDER BY created_at ASC;

-- Add a new comment
INSERT INTO blog_comments (
    blog_id,
    author_name,
    author_email,
    content
) VALUES (
    (SELECT id FROM blogs WHERE slug = 'your-blog-slug'),
    'John Doe',
    'john@example.com',
    'Great article! Thanks for sharing.'
);

-- Approve a comment
UPDATE blog_comments 
SET approved = true 
WHERE id = 'comment-uuid';

-- Get comment statistics
SELECT 
    COUNT(*) as total_comments,
    COUNT(*) FILTER (WHERE approved = true) as approved_comments,
    COUNT(*) FILTER (WHERE approved = false) as pending_comments
FROM blog_comments;

-- =====================================================
-- VIEW TRACKING
-- =====================================================

-- Record a blog view
INSERT INTO blog_views (blog_id, ip_address, user_agent)
VALUES (
    (SELECT id FROM blogs WHERE slug = 'your-blog-slug'),
    '192.168.1.1',
    'Mozilla/5.0...'
);

-- Increment view count (alternative method)
SELECT increment_blog_view_count(
    (SELECT id FROM blogs WHERE slug = 'your-blog-slug')
);

-- Get view statistics for a blog
SELECT 
    COUNT(*) as total_views,
    COUNT(DISTINCT ip_address) as unique_visitors
FROM blog_views 
WHERE blog_id = (SELECT id FROM blogs WHERE slug = 'your-blog-slug');

-- =====================================================
-- UTILITY QUERIES
-- =====================================================

-- Get all unique tags
SELECT DISTINCT unnest(tags) as tag
FROM blogs 
WHERE published = true 
ORDER BY tag;

-- Get tag counts
SELECT 
    unnest(tags) as tag,
    COUNT(*) as count
FROM blogs 
WHERE published = true 
GROUP BY unnest(tags)
ORDER BY count DESC;

-- Find duplicate slugs
SELECT slug, COUNT(*) as count
FROM blogs 
GROUP BY slug 
HAVING COUNT(*) > 1;

-- Get blogs without thumbnails
SELECT 
    slug,
    title,
    created_at
FROM blogs 
WHERE published = true 
AND (thumbnail_url IS NULL OR thumbnail_url = '')
ORDER BY created_at DESC;

-- Get blogs that need SEO optimization
SELECT 
    slug,
    title,
    meta_title,
    meta_description
FROM blogs 
WHERE published = true 
AND (meta_title IS NULL OR meta_description IS NULL)
ORDER BY created_at DESC;

-- =====================================================
-- BULK OPERATIONS
-- =====================================================

-- Publish all draft blogs
UPDATE blogs 
SET published = true 
WHERE published = false;

-- Update reading time for all blogs
UPDATE blogs 
SET reading_time = calculate_reading_time(content);

-- Add a tag to all blogs
UPDATE blogs 
SET tags = array_append(tags, 'new-tag')
WHERE NOT ('new-tag' = ANY(tags));

-- Remove a tag from all blogs
UPDATE blogs 
SET tags = array_remove(tags, 'old-tag')
WHERE 'old-tag' = ANY(tags);

-- =====================================================
-- EXPORT QUERIES
-- =====================================================

-- Export all blog data for backup
SELECT 
    b.*,
    ARRAY_AGG(c.name) as categories,
    COUNT(bv.id) as view_count_accurate
FROM blogs b
LEFT JOIN blog_category_relations bcr ON b.id = bcr.blog_id
LEFT JOIN blog_categories c ON bcr.category_id = c.id
LEFT JOIN blog_views bv ON b.id = bv.blog_id
GROUP BY b.id
ORDER BY b.created_at DESC;

-- Export blog statistics for reporting
SELECT 
    'Total Blogs' as metric,
    COUNT(*) as value
FROM blogs
UNION ALL
SELECT 
    'Published Blogs',
    COUNT(*) FILTER (WHERE published = true)
FROM blogs
UNION ALL
SELECT 
    'Featured Blogs',
    COUNT(*) FILTER (WHERE featured = true)
FROM blogs
UNION ALL
SELECT 
    'Total Views',
    SUM(view_count)
FROM blogs
UNION ALL
SELECT 
    'Average Views per Blog',
    ROUND(AVG(view_count), 2)
FROM blogs
WHERE view_count > 0;
