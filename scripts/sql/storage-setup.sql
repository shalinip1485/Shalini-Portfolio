-- =====================================================
-- Supabase Storage Setup for Blog Images
-- =====================================================
-- 
-- Run these scripts in your Supabase SQL editor to set up
-- the storage bucket and policies for blog image uploads
-- =====================================================

-- =====================================================
-- STORAGE BUCKET CREATION
-- =====================================================

-- Note: Storage buckets are typically created through the Supabase dashboard
-- Go to Storage > Create a new bucket with these settings:
-- 
-- Bucket name: blog-images
-- Public bucket: Yes (checked)
-- File size limit: 50MB (or your preferred limit)
-- Allowed MIME types: image/* (or leave empty for all types)

-- =====================================================
-- STORAGE POLICIES
-- =====================================================

-- Policy 1: Allow authenticated users to upload images
CREATE POLICY "Allow authenticated users to upload blog images" ON storage.objects
FOR INSERT WITH CHECK (
    bucket_id = 'blog-images' 
    AND auth.role() = 'authenticated'
    AND (storage.extension(name) = ANY(ARRAY['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg']))
);

-- Policy 2: Allow public to view images
CREATE POLICY "Allow public to view blog images" ON storage.objects
FOR SELECT USING (bucket_id = 'blog-images');

-- Policy 3: Allow authenticated users to update their uploaded images
CREATE POLICY "Allow authenticated users to update blog images" ON storage.objects
FOR UPDATE USING (
    bucket_id = 'blog-images' 
    AND auth.role() = 'authenticated'
);

-- Policy 4: Allow authenticated users to delete images
CREATE POLICY "Allow authenticated users to delete blog images" ON storage.objects
FOR DELETE USING (
    bucket_id = 'blog-images' 
    AND auth.role() = 'authenticated'
);

-- =====================================================
-- ALTERNATIVE: MORE PERMISSIVE POLICIES (for development)
-- =====================================================

-- If you're having issues with the above policies, you can use these more permissive ones:

/*
-- Allow anyone to upload (NOT recommended for production)
CREATE POLICY "Allow anyone to upload blog images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'blog-images');

-- Allow anyone to view
CREATE POLICY "Allow anyone to view blog images" ON storage.objects
FOR SELECT USING (bucket_id = 'blog-images');

-- Allow anyone to update
CREATE POLICY "Allow anyone to update blog images" ON storage.objects
FOR UPDATE USING (bucket_id = 'blog-images');

-- Allow anyone to delete
CREATE POLICY "Allow anyone to delete blog images" ON storage.objects
FOR DELETE USING (bucket_id = 'blog-images');
*/

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Check if bucket exists
SELECT name, public FROM storage.buckets WHERE name = 'blog-images';

-- Check storage policies
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage'
ORDER BY policyname;

-- =====================================================
-- TROUBLESHOOTING
-- =====================================================

-- If you're still having issues, check these:

-- 1. Verify your environment variables are correct
-- 2. Make sure you're authenticated in your app
-- 3. Check that the bucket name matches exactly: 'blog-images'
-- 4. Ensure the bucket is set to public
-- 5. Verify file size is within limits
-- 6. Check that file type is allowed

-- =====================================================
-- CLEANUP (if needed)
-- =====================================================

/*
-- Remove all policies for blog-images bucket
DELETE FROM storage.objects WHERE bucket_id = 'blog-images';

-- Drop policies (replace with actual policy names)
DROP POLICY IF EXISTS "Allow authenticated users to upload blog images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public to view blog images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to update blog images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to delete blog images" ON storage.objects;
*/
