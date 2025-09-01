# Personal Works Dynamic Setup Guide

## Overview
Your personal works page has been transformed from static images to a dynamic, manageable system where you can add, edit, and delete works through an admin interface.

## Features
- ✅ **Dynamic Content**: Personal works are now fetched from Supabase database
- ✅ **Admin Management**: Full CRUD operations for personal works
- ✅ **Image Upload**: Upload and manage work images
- ✅ **Grid Layout Control**: Choose between small (1/3), large (2/3), or full-width layouts
- ✅ **CometCard Component**: Beautiful animated cards using the CometCard component
- ✅ **Responsive Design**: Works on all device sizes

## Database Setup

### 1. Create the `personal_works` table in Supabase

Run this SQL in your Supabase SQL editor:

```sql
CREATE TABLE personal_works (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  grid_position TEXT NOT NULL DEFAULT 'col-span-4',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE personal_works ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (for admin access)
CREATE POLICY "Allow all operations for personal_works" ON personal_works
  FOR ALL USING (true);
```

### 2. Create the Storage Bucket

In your Supabase dashboard:
1. Go to Storage → Buckets
2. Create a new bucket called `personal-works`
3. Set it to public
4. Add this storage policy:

```sql
CREATE POLICY "Allow public access to personal-works" ON storage.objects
  FOR SELECT USING (bucket_id = 'personal-works');

CREATE POLICY "Allow authenticated uploads to personal-works" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'personal-works');

CREATE POLICY "Allow authenticated deletes from personal-works" ON storage.objects
  FOR DELETE USING (bucket_id = 'personal-works');
```

## Access URLs

### Admin Access
- **Main Admin Page**: `/admin`
- **Blog Management**: `/blog-manage` (password: `myblogcorner`)
- **Personal Works Management**: `/personal-works-manage` (password: `mypersonalworks`)

### Public Pages
- **Personal Works Display**: `/personal-works` (automatically shows dynamic content)

## How to Use

### 1. Add New Personal Work
1. Go to `/personal-works-manage`
2. Enter password: `mypersonalworks`
3. Click "Add New Work"
4. Fill in:
   - **Title**: Name of your work
   - **Description**: Optional description
   - **Grid Position**: Choose layout (small, large, or full-width)
   - **Image**: Upload your work image
5. Click "Create Work"

### 2. Edit Existing Work
1. Go to `/personal-works-manage`
2. Click "Edit" on any work
3. Modify the details
4. Click "Update Work"

### 3. Delete Work
1. Go to `/personal-works-manage`
2. Click "Delete" on any work
3. Confirm deletion

## Grid Layout Options

- **`col-span-4`**: Small card (1/3 width) - Good for individual works
- **`col-span-8`**: Large card (2/3 width) - Good for featured works
- **`col-span-12`**: Full width - Good for showcase pieces

## Technical Details

### Components Created
- `CometCard`: Animated card component with framer-motion
- `PersonalWorksManagePage`: Main management interface
- `AddPersonalWorkPage`: Add new works form
- `EditPersonalWorkPage`: Edit existing works form

### Database Schema
```typescript
interface PersonalWork {
  id: string
  title: string
  description: string
  image_url: string
  grid_position: string
  created_at: string
}
```

### File Structure
```
src/
├── app/
│   ├── personal-works/
│   │   ├── page.tsx (dynamic display)
│   │   └── personal-works.css
│   ├── personal-works-manage/
│   │   ├── page.tsx (main management)
│   │   ├── add/
│   │   │   └── page.tsx
│   │   └── edit/
│   │       └── [id]/
│   │           └── page.tsx
│   └── admin/
│       └── page.tsx
├── components/
│   └── ui/
│       └── comet-card.tsx
└── lib/
    └── supabase.ts (updated with PersonalWork types)
```

## Customization

### Change Passwords
Edit these constants in the respective files:
- Blog management: `src/app/blog-manage/page.tsx` - `BLOG_PASSWORD`
- Personal works: `src/app/personal-works-manage/page.tsx` - `PERSONAL_WORKS_PASSWORD`

### Modify Grid Layout
The grid system uses Tailwind's 12-column grid. You can modify the `gridPositionOptions` in the add/edit forms to include custom layouts.

### Styling
- Modify `src/app/personal-works/personal-works.css` for custom styles
- The CometCard component can be customized in `src/components/ui/comet-card.tsx`

## Troubleshooting

### Common Issues

1. **Images not uploading**: Check Supabase storage bucket permissions
2. **Database errors**: Verify table structure and RLS policies
3. **Authentication issues**: Check password constants in the code

### Debug Mode
Add console.logs in the management pages to debug any issues with data fetching or image uploads.

## Security Notes

- Passwords are hardcoded for simplicity - consider implementing proper authentication for production
- Storage bucket is public - ensure only appropriate images are uploaded
- Consider implementing user roles and proper authentication for production use

## Next Steps

1. **Set up the database** using the SQL commands above
2. **Test the system** by adding a few personal works
3. **Customize the styling** to match your portfolio design
4. **Consider adding more features** like:
   - Work categories/tags
   - Multiple image support
   - Work details pages
   - Social sharing
   - Analytics tracking

Your personal works page is now fully dynamic and manageable! 🎉 