"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, Blog } from '@/lib/supabase';
import { toast } from 'sonner';
import Image from 'next/image';
import {
  Edit as IconEdit,
  Trash2 as IconTrash,
  Plus as IconPlus,
  LogOut as IconLogout,
} from 'lucide-react';
import { BackButton } from '@/components/ui/back-button';

const BLOG_PASSWORD = 'myblogcorner';

export default function BlogManagePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const router = useRouter();

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === BLOG_PASSWORD) {
      setIsAuthenticated(true);
      toast.success('Access granted!');
    } else {
      toast.error('Incorrect password');
    }
  };

  const fetchBlogs = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching blogs:', error);
        toast.error('Failed to fetch blogs');
        return;
      }

      setBlogs(data || []);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      toast.error('Failed to fetch blogs');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteBlog = async (blogId: string, blogSlug: string) => {
    if (!confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(blogId);
    try {
      // Delete from database
      const { error: dbError } = await supabase
        .from('blogs')
        .delete()
        .eq('id', blogId);

      if (dbError) {
        throw dbError;
      }

      // Delete images from storage bucket
      const { data: blog } = await supabase
        .from('blogs')
        .select('thumbnail_url, cover_image_url')
        .eq('id', blogId)
        .single();

      if (blog) {
        // Extract file paths from URLs
        const deleteFromStorage = async (url: string) => {
          if (!url || !url.includes('blog-images/')) return;
          
          const filePath = url.split('blog-images/')[1];
          if (filePath) {
            await supabase.storage
              .from('blog-images')
              .remove([filePath]);
          }
        };

        await Promise.all([
          deleteFromStorage(blog.thumbnail_url),
          deleteFromStorage(blog.cover_image_url)
        ]);
      }

      // Revalidate the blog pages after deletion
      try {
        await fetch('/api/revalidate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ slug: blogSlug }),
        });
      } catch (revalidateError) {
        console.error('Revalidation failed:', revalidateError);
        // Don't fail the deletion if revalidation fails
      }

      toast.success('Blog post deleted successfully!');
      fetchBlogs(); // Refresh the list
    } catch (error) {
      console.error('Error deleting blog:', error);
      toast.error('Failed to delete blog post');
    } finally {
      setIsDeleting(null);
    }
  };

  const editBlog = (blogSlug: string) => {
    router.push(`/blog-manage/edit/${blogSlug}`);
  };

  const addNewBlog = () => {
    router.push('/blog-manage/add');
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchBlogs();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center gray-bg">
        <div className="max-w-md w-full mx-auto p-6">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-black/90 transition-colors"
              >
                Proceed
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gray-bg py-8">
      <div className="max-w-8xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Blog Management</h1>
            <div className="flex items-center gap-3">
              <button
                onClick={addNewBlog}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <IconPlus size={16} />
                Add New Blog
              </button>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
              >
                <IconLogout size={16} />
                Logout
              </button>
            </div>
          </div>

          {/* Blogs Table */}
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading blogs...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No blog posts yet.</p>
              <button
                onClick={addNewBlog}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Create Your First Blog Post
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold">Thumbnail</th>
                    <th className="text-left py-3 px-4 font-semibold">Title</th>
                    <th className="text-left py-3 px-4 font-semibold">Description</th>
                    <th className="text-left py-3 px-4 font-semibold">Slug</th>
                    <th className="text-left py-3 px-4 font-semibold">Created</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((blog) => (
                    <tr key={blog.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                          {blog.thumbnail_url || blog.cover_image_url ? (
                            <Image
                              src={blog.thumbnail_url || blog.cover_image_url || ''}
                              alt={blog.title}
                              width={80}
                              height={80}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                              No Image
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="max-w-xs">
                          <p className="font-medium text-gray-900 truncate">{blog.title}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="max-w-xs">
                          <p className="text-gray-600 text-sm line-clamp-2">{blog.description}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">
                          {blog.slug}
                        </code>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-500">
                          {new Date(blog.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => editBlog(blog.slug)}
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                            title="Edit blog"
                          >
                            <IconEdit size={16} />
                            Edit
                          </button>
                          <button
                            onClick={() => deleteBlog(blog.id, blog.slug)}
                            disabled={isDeleting === blog.id}
                            className="flex items-center gap-1 text-red-600 hover:text-red-800 transition-colors disabled:opacity-50"
                            title="Delete blog"
                          >
                            <IconTrash size={16} />
                            {isDeleting === blog.id ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      
      {/* Back Button - Sticky at bottom */}
      <BackButton />
    </div>
  );
} 