# Blog Management Scripts

This directory contains comprehensive scripts for managing your blog system in your portfolio project.

## 📁 File Structure

```
scripts/
├── README.md                    # This file
├── blog-management.js           # Interactive blog management CLI tool
├── sql/
│   ├── setup-blog-tables.sql    # Complete database setup with all features
│   ├── simple-blog-setup.sql    # Basic database setup (recommended to start)
│   └── blog-operations.sql      # Common SQL operations and queries
```

## 🚀 Quick Start

### 1. Database Setup

Choose one of the SQL setup files:

**For beginners (recommended):**
```sql
-- Run this in your Supabase SQL editor
-- Copy and paste the contents of scripts/sql/simple-blog-setup.sql
```

**For advanced users:**
```sql
-- Run this in your Supabase SQL editor
-- Copy and paste the contents of scripts/sql/setup-blog-tables.sql
```

### 2. Using the Blog Management Script

```bash
# Make the script executable
chmod +x scripts/blog-management.js

# Show help
node scripts/blog-management.js help

# Create a new blog post
node scripts/blog-management.js create

# List all blog posts
node scripts/blog-management.js list

# Delete a blog post
node scripts/blog-management.js delete

# Update blog metadata
node scripts/blog-management.js update

# Validate blog data
node scripts/blog-management.js validate
```

## 📋 Features

### Blog Management Script (`blog-management.js`)

- ✅ **Interactive blog creation** with validation
- ✅ **Automatic slug generation** from titles
- ✅ **JSON file management** for blog data
- ✅ **Data validation** with error reporting
- ✅ **CRUD operations** (Create, Read, Update, Delete)
- ✅ **Metadata management** (title, description, images)

### Database Setup Scripts

#### Simple Setup (`simple-blog-setup.sql`)
- Basic blogs table with essential fields
- Row Level Security (RLS) policies
- Automatic timestamps
- Sample blog post
- Perfect for getting started

#### Complete Setup (`setup-blog-tables.sql`)
- Full-featured blog system
- Categories and tags support
- Comments system
- View tracking
- Analytics and statistics
- Advanced search capabilities
- SEO optimization fields

### SQL Operations (`blog-operations.sql`)

- ✅ **CRUD operations** for blogs
- ✅ **Search and filtering** queries
- ✅ **Category management**
- ✅ **Analytics and statistics**
- ✅ **Comment management**
- ✅ **View tracking**
- ✅ **Bulk operations**
- ✅ **Export queries**

## 🗄️ Database Schema

### Basic Schema (Simple Setup)

```sql
blogs (
    id UUID PRIMARY KEY,
    slug VARCHAR(255) UNIQUE,
    title VARCHAR(500),
    description TEXT,
    content TEXT,
    thumbnail_url TEXT,
    cover_image_url TEXT,
    published BOOLEAN DEFAULT false,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)
```

### Advanced Schema (Complete Setup)

```sql
blogs (
    id UUID PRIMARY KEY,
    slug VARCHAR(255) UNIQUE,
    title VARCHAR(500),
    description TEXT,
    content TEXT,
    thumbnail_url TEXT,
    cover_image_url TEXT,
    published BOOLEAN DEFAULT false,
    featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    reading_time INTEGER DEFAULT 0,
    tags TEXT[],
    meta_title VARCHAR(255),
    meta_description TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)

blog_categories (
    id UUID PRIMARY KEY,
    name VARCHAR(100) UNIQUE,
    slug VARCHAR(100) UNIQUE,
    description TEXT,
    color VARCHAR(7),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)

blog_comments (
    id UUID PRIMARY KEY,
    blog_id UUID REFERENCES blogs(id),
    author_name VARCHAR(100),
    author_email VARCHAR(255),
    content TEXT,
    approved BOOLEAN DEFAULT false,
    parent_id UUID REFERENCES blog_comments(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)
```

## 🔧 Usage Examples

### Creating a Blog Post

```bash
# Interactive creation
node scripts/blog-management.js create

# The script will prompt you for:
# - Blog title
# - Description
# - Slug (auto-generated)
# - Thumbnail URL (optional)
# - Cover image URL (optional)
# - Content
```

### Database Operations

```sql
-- Get all published blogs
SELECT * FROM blogs WHERE published = true ORDER BY created_at DESC;

-- Get a specific blog
SELECT * FROM blogs WHERE slug = 'your-slug' AND published = true;

-- Insert a new blog
INSERT INTO blogs (slug, title, description, content, published) 
VALUES ('my-new-post', 'My New Post', 'Description', 'Content', false);

-- Update a blog
UPDATE blogs 
SET title = 'Updated Title', published = true 
WHERE slug = 'my-new-post';

-- Delete a blog
DELETE FROM blogs WHERE slug = 'my-new-post';
```

### Search and Filtering

```sql
-- Search by title or description
SELECT * FROM blogs 
WHERE published = true 
AND (title ILIKE '%design%' OR description ILIKE '%design%')
ORDER BY created_at DESC;

-- Get featured blogs
SELECT * FROM blogs 
WHERE published = true AND featured = true 
ORDER BY created_at DESC;

-- Get blogs by date range
SELECT * FROM blogs 
WHERE published = true 
AND created_at BETWEEN '2024-01-01' AND '2024-12-31'
ORDER BY created_at DESC;
```

## 🔐 Security

### Row Level Security (RLS)

The scripts include RLS policies that:

- **Public users** can only view published blogs
- **Authenticated users** can view all blogs and perform CRUD operations
- **Comments** can be inserted by anyone but only approved ones are visible
- **View tracking** is open for insertion but restricted for viewing

### Authentication

Your blog management system uses password protection:
- Password: `myblogcorner` (defined in `src/app/blog-manage/page.tsx`)
- Change this password in the source code for security

## 📊 Analytics

### Basic Statistics

```sql
-- Get blog statistics
SELECT 
    COUNT(*) as total_blogs,
    COUNT(*) FILTER (WHERE published = true) as published_blogs,
    SUM(view_count) as total_views,
    AVG(view_count) as avg_views_per_blog
FROM blogs;
```

### View Tracking

```sql
-- Record a view
INSERT INTO blog_views (blog_id, ip_address, user_agent)
VALUES (
    (SELECT id FROM blogs WHERE slug = 'your-slug'),
    '192.168.1.1',
    'Mozilla/5.0...'
);

-- Get view statistics
SELECT 
    COUNT(*) as total_views,
    COUNT(DISTINCT ip_address) as unique_visitors
FROM blog_views 
WHERE blog_id = (SELECT id FROM blogs WHERE slug = 'your-slug');
```

## 🛠️ Customization

### Adding New Fields

To add new fields to your blog system:

1. **Update the database schema:**
```sql
ALTER TABLE blogs ADD COLUMN new_field VARCHAR(255);
```

2. **Update your TypeScript interfaces** in `src/lib/supabase.ts`:
```typescript
export interface Blog {
  // ... existing fields
  new_field?: string;
}
```

3. **Update your blog management forms** in the React components

### Adding New Features

The modular design allows you to:

- Add new tables for additional features
- Extend the blog management script
- Create new SQL queries for specific needs
- Add new validation rules

## 🚨 Troubleshooting

### Common Issues

1. **"Table doesn't exist" error**
   - Make sure you've run the SQL setup scripts in your Supabase SQL editor

2. **"Permission denied" error**
   - Check that RLS policies are correctly set up
   - Verify your authentication status

3. **"Slug already exists" error**
   - Use the validation script to check for duplicates
   - Generate a unique slug

4. **Images not loading**
   - Verify your Supabase storage bucket is set up
   - Check that the `blog-images` bucket exists
   - Ensure proper permissions on the bucket

### Debugging

```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' AND table_name LIKE 'blog%';

-- Check RLS policies
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables WHERE tablename LIKE 'blog%';

-- Check for duplicate slugs
SELECT slug, COUNT(*) as count 
FROM blogs GROUP BY slug HAVING COUNT(*) > 1;
```

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🤝 Contributing

To improve these scripts:

1. Test your changes thoroughly
2. Update the documentation
3. Follow the existing code style
4. Add error handling where appropriate

## 📄 License

These scripts are part of your portfolio project and follow the same license terms.
