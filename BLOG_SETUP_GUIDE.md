# Blog System Setup Guide

## ✅ Your `page.tsx` should work! Here's what you need to do:

### 1. Environment Variables Setup

Create a `.env.local` file in your project root with:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Optional: Service role key (for server-side operations)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Blog Management Password (change this for security)
BLOG_PASSWORD=myblogcorner
```

### 2. Database Setup

Run one of these SQL scripts in your Supabase SQL editor:

**For beginners (recommended):**
```sql
-- Copy and paste the contents of scripts/sql/simple-blog-setup.sql
```

**For advanced features:**
```sql
-- Copy and paste the contents of scripts/sql/setup-blog-tables.sql
```

### 3. Storage Bucket Setup

In your Supabase dashboard:
1. Go to Storage
2. Create a new bucket called `blog-images`
3. Set it to public
4. Add this policy for authenticated users:

```sql
CREATE POLICY "Allow authenticated users to upload images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'blog-images' AND auth.role() = 'authenticated');

CREATE POLICY "Allow public to view images" ON storage.objects
FOR SELECT USING (bucket_id = 'blog-images');
```

### 4. Verify Your Setup

Your `page.tsx` file should work because:

✅ **Interface matches database schema** - Updated `src/lib/supabase.ts`  
✅ **Form fields match required data** - Title, description, content, images  
✅ **File upload functionality** - Handles thumbnail and cover images  
✅ **Rich text editor** - TipTap editor with all extensions  
✅ **Validation** - Required fields and error handling  
✅ **Navigation** - Proper routing and back buttons  

### 5. Test the Blog System

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Navigate to blog management:**
   ```
   http://localhost:3000/blog-manage
   ```

3. **Enter the password:** `myblogcorner`

4. **Create a test blog post**

### 6. Common Issues & Solutions

#### Issue: "Supabase connection failed"
**Solution:** Check your environment variables in `.env.local`

#### Issue: "Table 'blogs' doesn't exist"
**Solution:** Run the SQL setup script in Supabase

#### Issue: "Permission denied"
**Solution:** Check RLS policies are set up correctly

#### Issue: "Image upload failed"
**Solution:** Verify the `blog-images` bucket exists and has proper policies

### 7. Your Blog System Features

Your `page.tsx` includes:

- ✅ **Rich text editor** with formatting tools
- ✅ **Image upload** (thumbnail and cover)
- ✅ **YouTube embedding**
- ✅ **Figma embedding**
- ✅ **Auto-slug generation**
- ✅ **Live preview**
- ✅ **Form validation**
- ✅ **Error handling**
- ✅ **Success notifications**

### 8. Next Steps

1. **Customize the password** in `src/app/blog-manage/page.tsx`
2. **Add more fields** if needed (tags, categories, etc.)
3. **Style the forms** to match your design
4. **Add SEO fields** (meta title, meta description)
5. **Implement draft/publish functionality**

### 9. Database Schema Compatibility

Your current interface supports:
- Basic fields: `title`, `description`, `content`, `slug`
- Images: `thumbnail_url`, `cover_image_url`
- Optional fields: `published`, `featured`, `tags`, `meta_title`, `meta_description`

The database will automatically handle:
- `id` (UUID generation)
- `created_at` (timestamp)
- `updated_at` (auto-update trigger)

## 🎉 You're all set!

Your blog management system should work perfectly with the provided SQL scripts and your existing React components.
