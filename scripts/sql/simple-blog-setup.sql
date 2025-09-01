-- =====================================================
-- Simple Blog Database Setup
-- =====================================================
-- 
-- Basic blog setup without optional features
-- Perfect for getting started quickly
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create blogs table (basic version)
CREATE TABLE IF NOT EXISTS blogs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT NOT NULL,
    content TEXT NOT NULL,
    thumbnail_url TEXT,
    cover_image_url TEXT,
    published BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create basic indexes
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(published);
CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON blogs(created_at DESC);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_blogs_updated_at 
    BEFORE UPDATE ON blogs 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies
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

-- Insert sample blog post
INSERT INTO blogs (slug, title, description, content, published) VALUES
    ('welcome-to-my-blog', 
     'Welcome to My Blog', 
     'An introduction to my blog where I share insights about design and development.',
     '<h1>Welcome to My Blog</h1><p>This is my first blog post where I''ll be sharing insights about design and development.</p><h2>What to Expect</h2><p>I''ll be writing about:</p><ul><li>UI/UX Design principles</li><li>Web development tutorials</li><li>Project case studies</li><li>Tips and tricks</li></ul><p>Stay tuned for more content!</p>',
     true
    )
ON CONFLICT (slug) DO NOTHING;

-- Basic queries for your application
-- Get all published blogs
-- SELECT * FROM blogs WHERE published = true ORDER BY created_at DESC;

-- Get a specific blog by slug
-- SELECT * FROM blogs WHERE slug = 'your-slug' AND published = true;

-- Insert a new blog
-- INSERT INTO blogs (slug, title, description, content, published) VALUES ('your-slug', 'Your Title', 'Your Description', 'Your Content', false);

-- Update a blog
-- UPDATE blogs SET title = 'New Title', description = 'New Description', content = 'New Content' WHERE slug = 'your-slug';

-- Delete a blog
-- DELETE FROM blogs WHERE slug = 'your-slug';
