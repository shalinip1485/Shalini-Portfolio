-- =====================================================
-- Blog Database Setup Scripts for Portfolio Project
-- =====================================================
-- 
-- This script sets up the complete database structure for the blog system
-- Run these scripts in your Supabase SQL editor
--
-- Features:
-- ✅ Blogs table with full CRUD support
-- ✅ Row Level Security (RLS) policies
-- ✅ Automatic timestamps
-- ✅ Image storage integration
-- ✅ Search and filtering capabilities
-- =====================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- =====================================================
-- BLOGS TABLE
-- =====================================================

-- Create blogs table
CREATE TABLE IF NOT EXISTS blogs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT NOT NULL,
    content TEXT NOT NULL,
    thumbnail_url TEXT,
    cover_image_url TEXT,
    published BOOLEAN DEFAULT false,
    featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    reading_time INTEGER DEFAULT 0,
    tags TEXT[] DEFAULT '{}',
    meta_title VARCHAR(255),
    meta_description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(published);
CREATE INDEX IF NOT EXISTS idx_blogs_featured ON blogs(featured);
CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON blogs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_title_trgm ON blogs USING gin(title gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_blogs_description_trgm ON blogs USING gin(description gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_blogs_tags ON blogs USING gin(tags);

-- =====================================================
-- BLOG CATEGORIES TABLE (Optional)
-- =====================================================

-- Create blog categories table
CREATE TABLE IF NOT EXISTS blog_categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#000000',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create blog_category_relations table for many-to-many relationship
CREATE TABLE IF NOT EXISTS blog_category_relations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    blog_id UUID REFERENCES blogs(id) ON DELETE CASCADE,
    category_id UUID REFERENCES blog_categories(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(blog_id, category_id)
);

-- Create indexes for categories
CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON blog_categories(slug);
CREATE INDEX IF NOT EXISTS idx_blog_category_relations_blog_id ON blog_category_relations(blog_id);
CREATE INDEX IF NOT EXISTS idx_blog_category_relations_category_id ON blog_category_relations(category_id);

-- =====================================================
-- BLOG COMMENTS TABLE (Optional)
-- =====================================================

-- Create blog comments table
CREATE TABLE IF NOT EXISTS blog_comments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    blog_id UUID REFERENCES blogs(id) ON DELETE CASCADE,
    author_name VARCHAR(100) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    approved BOOLEAN DEFAULT false,
    parent_id UUID REFERENCES blog_comments(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for comments
CREATE INDEX IF NOT EXISTS idx_blog_comments_blog_id ON blog_comments(blog_id);
CREATE INDEX IF NOT EXISTS idx_blog_comments_approved ON blog_comments(approved);
CREATE INDEX IF NOT EXISTS idx_blog_comments_parent_id ON blog_comments(parent_id);

-- =====================================================
-- BLOG VIEWS TRACKING TABLE (Optional)
-- =====================================================

-- Create blog views tracking table
CREATE TABLE IF NOT EXISTS blog_views (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    blog_id UUID REFERENCES blogs(id) ON DELETE CASCADE,
    ip_address INET,
    user_agent TEXT,
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for views tracking
CREATE INDEX IF NOT EXISTS idx_blog_views_blog_id ON blog_views(blog_id);
CREATE INDEX IF NOT EXISTS idx_blog_views_viewed_at ON blog_views(viewed_at);

-- =====================================================
-- FUNCTIONS AND TRIGGERS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_blogs_updated_at 
    BEFORE UPDATE ON blogs 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_categories_updated_at 
    BEFORE UPDATE ON blog_categories 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_comments_updated_at 
    BEFORE UPDATE ON blog_comments 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate reading time
CREATE OR REPLACE FUNCTION calculate_reading_time(content TEXT)
RETURNS INTEGER AS $$
BEGIN
    -- Average reading speed: 200 words per minute
    RETURN GREATEST(1, LENGTH(content) / 1000);
END;
$$ LANGUAGE plpgsql;

-- Function to update view count
CREATE OR REPLACE FUNCTION increment_blog_view_count(blog_uuid UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE blogs 
    SET view_count = view_count + 1 
    WHERE id = blog_uuid;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_category_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_views ENABLE ROW LEVEL SECURITY;

-- Blogs policies
CREATE POLICY "Public blogs are viewable by everyone" ON blogs
    FOR SELECT USING (published = true);

CREATE POLICY "All blogs are viewable by authenticated users" ON blogs
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Blogs are insertable by authenticated users" ON blogs
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Blogs are updatable by authenticated users" ON blogs
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Blogs are deletable by authenticated users" ON blogs
    FOR DELETE USING (auth.role() = 'authenticated');

-- Blog categories policies
CREATE POLICY "Blog categories are viewable by everyone" ON blog_categories
    FOR SELECT USING (true);

CREATE POLICY "Blog categories are manageable by authenticated users" ON blog_categories
    FOR ALL USING (auth.role() = 'authenticated');

-- Blog category relations policies
CREATE POLICY "Blog category relations are viewable by everyone" ON blog_category_relations
    FOR SELECT USING (true);

CREATE POLICY "Blog category relations are manageable by authenticated users" ON blog_category_relations
    FOR ALL USING (auth.role() = 'authenticated');

-- Blog comments policies
CREATE POLICY "Approved comments are viewable by everyone" ON blog_comments
    FOR SELECT USING (approved = true);

CREATE POLICY "Comments are insertable by everyone" ON blog_comments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Comments are manageable by authenticated users" ON blog_comments
    FOR ALL USING (auth.role() = 'authenticated');

-- Blog views policies
CREATE POLICY "Blog views are insertable by everyone" ON blog_views
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Blog views are viewable by authenticated users" ON blog_views
    FOR SELECT USING (auth.role() = 'authenticated');

-- =====================================================
-- SAMPLE DATA (Optional)
-- =====================================================

-- Insert sample blog categories
INSERT INTO blog_categories (name, slug, description, color) VALUES
    ('Design', 'design', 'UI/UX design articles and tips', '#FF6B6B'),
    ('Development', 'development', 'Web development tutorials and guides', '#4ECDC4'),
    ('Tutorials', 'tutorials', 'Step-by-step tutorials', '#45B7D1'),
    ('Tips & Tricks', 'tips-tricks', 'Helpful tips and tricks', '#96CEB4'),
    ('Case Studies', 'case-studies', 'Project case studies and analysis', '#FFEAA7')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample blog post
INSERT INTO blogs (slug, title, description, content, published, featured, tags) VALUES
    ('welcome-to-my-blog', 
     'Welcome to My Blog', 
     'An introduction to my blog where I share insights about design and development.',
     '<h1>Welcome to My Blog</h1><p>This is my first blog post where I''ll be sharing insights about design and development.</p><h2>What to Expect</h2><p>I''ll be writing about:</p><ul><li>UI/UX Design principles</li><li>Web development tutorials</li><li>Project case studies</li><li>Tips and tricks</li></ul><p>Stay tuned for more content!</p>',
     true, 
     true,
     ARRAY['welcome', 'introduction', 'design', 'development']
    )
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- USEFUL QUERIES AND VIEWS
-- =====================================================

-- Create a view for published blogs with categories
CREATE OR REPLACE VIEW published_blogs_with_categories AS
SELECT 
    b.*,
    COALESCE(
        ARRAY_AGG(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL),
        '{}'
    ) as categories
FROM blogs b
LEFT JOIN blog_category_relations bcr ON b.id = bcr.blog_id
LEFT JOIN blog_categories c ON bcr.category_id = c.id
WHERE b.published = true
GROUP BY b.id
ORDER BY b.created_at DESC;

-- Create a view for blog statistics
CREATE OR REPLACE VIEW blog_statistics AS
SELECT 
    COUNT(*) as total_blogs,
    COUNT(*) FILTER (WHERE published = true) as published_blogs,
    COUNT(*) FILTER (WHERE featured = true) as featured_blogs,
    SUM(view_count) as total_views,
    AVG(view_count) as avg_views_per_blog
FROM blogs;

-- =====================================================
-- STORAGE BUCKET SETUP (Optional)
-- =====================================================

-- Note: Storage buckets are typically created through the Supabase dashboard
-- or using the storage API. Here's a reference for the bucket structure:

/*
Blog Images Storage Bucket Structure:
- blog-images/
  ├── thumbnails/
  │   ├── blog-slug-1.jpg
  │   └── blog-slug-2.jpg
  ├── covers/
  │   ├── blog-slug-1.jpg
  │   └── blog-slug-2.jpg
  └── content/
      ├── blog-slug-1/
      │   ├── image1.jpg
      │   └── image2.png
      └── blog-slug-2/
          └── image1.jpg
*/

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Verify tables were created
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name LIKE 'blog%'
ORDER BY table_name;

-- Verify indexes were created
SELECT 
    indexname,
    tablename
FROM pg_indexes 
WHERE tablename LIKE 'blog%'
ORDER BY tablename, indexname;

-- Verify RLS is enabled
SELECT 
    schemaname,
    tablename,
    rowsecurity
FROM pg_tables 
WHERE tablename LIKE 'blog%'
ORDER BY tablename;

-- =====================================================
-- CLEANUP SCRIPT (if needed)
-- =====================================================

/*
-- Uncomment and run this section if you need to clean up the database

-- Drop all blog-related tables
DROP TABLE IF EXISTS blog_views CASCADE;
DROP TABLE IF EXISTS blog_comments CASCADE;
DROP TABLE IF EXISTS blog_category_relations CASCADE;
DROP TABLE IF EXISTS blog_categories CASCADE;
DROP TABLE IF EXISTS blogs CASCADE;

-- Drop functions
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS calculate_reading_time(TEXT) CASCADE;
DROP FUNCTION IF EXISTS increment_blog_view_count(UUID) CASCADE;

-- Drop views
DROP VIEW IF EXISTS published_blogs_with_categories CASCADE;
DROP VIEW IF EXISTS blog_statistics CASCADE;
*/
