"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase, CreateBlogData, Blog } from '@/lib/supabase';
import { decodeHtmlEntities, cleanFigmaUrl } from '@/lib/utils';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import YouTube from '@tiptap/extension-youtube';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Highlight } from '@tiptap/extension-highlight';
import { CodeBlock } from '@tiptap/extension-code-block';
import { Code } from '@tiptap/extension-code';
import { Blockquote } from '@tiptap/extension-blockquote';
import { HorizontalRule } from '@tiptap/extension-horizontal-rule';
import { ListItem } from '@tiptap/extension-list-item';
import { BulletList } from '@tiptap/extension-bullet-list';
import { OrderedList } from '@tiptap/extension-ordered-list';
import { Heading } from '@tiptap/extension-heading';
import { Paragraph } from '@tiptap/extension-paragraph';
import { Bold } from '@tiptap/extension-bold';
import { Italic } from '@tiptap/extension-italic';
import { Strike } from '@tiptap/extension-strike';
import { Subscript } from '@tiptap/extension-subscript';
import { Superscript } from '@tiptap/extension-superscript';
import { FontFamily } from '@tiptap/extension-font-family';
import { FontSize } from '@tiptap/extension-font-size';
import { Typography } from '@tiptap/extension-typography';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { Iframe } from '@/lib/iframe-extension';
import { toast } from 'sonner';
import {
  Bold as IconBold,
  Italic as IconItalic,
  Underline as IconUnderline,
  Strikethrough as IconStrikethrough,
  Heading1,
  Heading2,
  Heading3,
  List as IconList,
  ListOrdered as IconListOrdered,
  Quote as IconQuote,
  Code as IconCode,
  CodeSquare,
  AlignLeft as IconAlignLeft,
  AlignCenter as IconAlignCenter,
  AlignRight as IconAlignRight,
  Link as IconLink,
  Image as IconImage,
  Youtube as IconYoutube,
  Minus as IconMinus,
  Table as IconTable,
  ArrowLeft as IconArrowLeft,
  Save as IconSave,
} from 'lucide-react';
import { BackButton } from '@/components/ui/back-button';

export default function EditBlogPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBlog, setIsLoadingBlog] = useState(true);
  const [blogData, setBlogData] = useState({
    title: '',
    description: '',
    slug: '',
    thumbnail_url: '',
    cover_image_url: '',
  });
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [blogId, setBlogId] = useState<string>('');
  const router = useRouter();
  const params = useParams();

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // Allow iframe content in the editor
        codeBlock: {
          HTMLAttributes: {
            class: 'bg-gray-100 p-4 rounded',
          },
        },
      }),
      Image,
      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
      }),
      YouTube.configure({
        inline: false,
        width: 640,
        height: 360,
        allowFullscreen: true,
        HTMLAttributes: { class: 'w-full aspect-video' },
      }),
      Placeholder.configure({
        placeholder: 'Start writing your blog post...',
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      CodeBlock,
      Code,
      Blockquote,
      HorizontalRule,
      ListItem,
      BulletList,
      OrderedList,
      Heading,
      Paragraph,
      Bold,
      Italic,
      Strike,
      Subscript,
      Superscript,
      FontFamily,
      FontSize,
      Typography,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Iframe.configure({
        HTMLAttributes: {
          class: 'figma-embed-wrapper',
        },
      }),
    ],
    content: '',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setEditorContent(editor.getHTML());
    },
    // Allow iframe content
    parseOptions: {
      preserveWhitespace: 'full',
    },
  });

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `blog-images/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('blog-images')
      .upload(filePath, file);

    if (uploadError) {
      throw new Error('Error uploading image');
    }

    const { data } = supabase.storage
      .from('blog-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleImageUpload = async (file: File) => {
    setIsUploadingImage(true);
    try {
      const imageUrl = await uploadImage(file);
      editor?.chain().focus().setImage({ src: imageUrl }).run();
      toast.success('Image uploaded successfully!');
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const insertFigmaEmbed = () => {
    const figmaUrl = prompt('Enter Figma URL or embed URL:\n\n• Regular URL: https://www.figma.com/file/... or https://www.figma.com/proto/...\n• Embed URL: @https://embed.figma.com/proto/...\n\nFor direct embed, use @ prefix');
    if (!figmaUrl) return;

    // Clean the URL - remove any HTML entities or anchor tags
    const cleanUrl = cleanFigmaUrl(figmaUrl);

    // Validate Figma URL
    if (!cleanUrl.includes('figma.com/')) {
      toast.error('Please enter a valid Figma URL');
      return;
    }

    // Convert Figma URL to embed URL
    let embedUrl = cleanUrl;
    
    // Handle different Figma URL formats
    if (cleanUrl.includes('embed.figma.com/')) {
      // Already an embed URL - use as-is
      embedUrl = cleanUrl;
    } else if (cleanUrl.includes('figma.com/file/')) {
      // For Figma files
      embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(cleanUrl)}`;
    } else if (cleanUrl.includes('figma.com/proto/')) {
      // For Figma prototypes
      embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(cleanUrl)}`;
    } else if (cleanUrl.includes('figma.com/embed')) {
      // Already an embed URL
      embedUrl = cleanUrl;
    } else {
      // Try to convert any other Figma URL
      embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(cleanUrl)}`;
    }

    console.log('Original Figma URL:', figmaUrl);
    console.log('Cleaned URL:', cleanUrl);
    console.log('Converted embed URL:', embedUrl);

    // Create a simple iframe element that matches the working HTML version
    const figmaEmbed = `<div class="figma-embed-wrapper">
      <iframe 
        style="border: 1px solid rgba(0, 0, 0, 0.1);" 
        class="w-full min-h-[80vh] lg:min-h-[100vh] sm:min-h-[80vh] rounded-lg" 
        src="${embedUrl}" 
        allowfullscreen
        title="Figma Prototype"
      ></iframe>
    </div>`;
    
    // Use the custom iframe command
    try {
      const result = editor?.chain().focus().setIframe({
        src: embedUrl,
        title: 'Figma Prototype',
      }).run();
      
      console.log('Insert result:', result);
      
      // Check if content was actually inserted
      setTimeout(() => {
        const currentContent = editor?.getHTML();
        console.log('Current editor content after insert:', currentContent);
        
        // Check if iframe is in the content
        if (currentContent && currentContent.includes('iframe')) {
          console.log('✅ Figma embed found in editor content');
        } else {
          console.log('❌ Figma embed NOT found in editor content');
        }
      }, 100);
      
    } catch (error) {
      console.error('Error inserting Figma embed:', error);
      toast.error('Failed to insert Figma embed');
    }
    
    console.log('Inserting Figma embed:', figmaEmbed);
    
    // Insert the content
    const result = editor?.chain().focus().insertContent(figmaEmbed).run();
    console.log('Insert result:', result);
    
    // Check if content was actually inserted
    setTimeout(() => {
      const currentContent = editor?.getHTML();
      console.log('Current editor content after insert:', currentContent);
      
      // Check if iframe is in the content
      if (currentContent && currentContent.includes('figma-embed-wrapper')) {
        console.log('✅ Figma embed found in editor content');
      } else {
        console.log('❌ Figma embed NOT found in editor content');
      }
    }, 100);
    
    toast.success('Figma embed inserted! Check the preview to ensure it loads correctly.');
  };

  const insertYouTubeEmbed = () => {
    const youtubeUrl = prompt('Enter YouTube URL');
    if (!youtubeUrl) return;

    editor?.chain().focus().setYoutubeVideo({ src: youtubeUrl }).run();
    toast.success('YouTube video inserted!');
  };

  const [blogContent, setBlogContent] = useState<string>('');
  const [editorContent, setEditorContent] = useState<string>('');

  const fetchBlog = async (slug: string) => {
    try {
      const { data: blog, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error || !blog) {
        toast.error('Blog post not found');
        router.push('/blog-manage');
        return;
      }

      setBlogId(blog.id);
      setBlogData({
        title: blog.title,
        description: blog.description,
        slug: blog.slug,
        thumbnail_url: blog.thumbnail_url || '',
        cover_image_url: blog.cover_image_url || '',
      });

      // Store the blog content to set in editor when ready
      setBlogContent(blog.content || '');
    } catch (error) {
      console.error('Error fetching blog:', error);
      toast.error('Failed to load blog post');
      router.push('/blog-manage');
    } finally {
      setIsLoadingBlog(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor) return;

    setIsLoading(true);
    try {
      let thumbnailUrl = blogData.thumbnail_url;
      let coverUrl = blogData.cover_image_url;

      if (thumbnailFile) {
        thumbnailUrl = await uploadImage(thumbnailFile);
      }
      if (coverFile) {
        coverUrl = await uploadImage(coverFile);
      }

      const editorHtml = editor.getHTML();
      console.log('Saving content to database:', editorHtml.substring(0, 200) + '...');
      
      const blogDataToSave: CreateBlogData = {
        slug: blogData.slug || generateSlug(blogData.title),
        title: blogData.title,
        description: blogData.description,
        thumbnail_url: thumbnailUrl,
        cover_image_url: coverUrl,
        content: editorHtml,
      };

      const { error } = await supabase
        .from('blogs')
        .update(blogDataToSave)
        .eq('id', blogId);

      if (error) throw error;

      // Revalidate the blog pages to show updated content
      try {
        await fetch('/api/revalidate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ slug: blogDataToSave.slug }),
        });
      } catch (revalidateError) {
        console.error('Revalidation failed:', revalidateError);
        // Don't fail the update if revalidation fails
      }

      toast.success('Blog post updated successfully!');
      router.push('/blog-manage');
    } catch (error) {
      console.error('Error updating blog:', error);
      toast.error('Error updating blog post');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (params.slug && typeof params.slug === 'string') {
      fetchBlog(params.slug);
    }
  }, [params.slug]);

  // Set editor content when both editor and blog content are ready
  useEffect(() => {
    if (editor && blogContent && !isLoadingBlog) {
      console.log('Setting editor content:', blogContent.substring(0, 100) + '...');
      
      // Decode HTML entities if they exist
      const decodedContent = decodeHtmlEntities(blogContent);
      console.log('Decoded content:', decodedContent.substring(0, 100) + '...');
      
      // Clear the editor first, then set new content
      editor.commands.clearContent();
      editor.commands.setContent(decodedContent);
      // Update the editor content state
      setEditorContent(decodedContent);
      // Force a re-render of the editor
      editor.commands.focus();
    }
  }, [editor, blogContent, isLoadingBlog]);

  if (isLoadingBlog) {
    return (
      <div className="min-h-screen gray-bg py-8">
        <div className="max-w-8xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading blog post...</p>
            </div>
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
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/blog-manage')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
              >
                <IconArrowLeft size={16} />
                Back to Blog Management
              </button>
              <h1 className="text-3xl font-bold">Edit Blog Post</h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Title *
                </label>
                <input
                  type="text"
                  value={blogData.title}
                  onChange={(e) => setBlogData({ ...blogData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter blog title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slug
                </label>
                <input
                  type="text"
                  value={blogData.slug}
                  onChange={(e) => setBlogData({ ...blogData, slug: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Auto-generated from title"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Description *
              </label>
              <textarea
                value={blogData.description}
                onChange={(e) => setBlogData({ ...blogData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter a short description for the blog"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thumbnail Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {blogData.thumbnail_url && (
                  <p className="text-sm text-gray-500 mt-1">Current: {blogData.thumbnail_url}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {blogData.cover_image_url && (
                  <p className="text-sm text-gray-500 mt-1">Current: {blogData.cover_image_url}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Content *
              </label>
              {/* Split editor and preview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="border border-gray-300 rounded-md">
                  <div className="border-b border-gray-300 p-4 bg-gray-50">
                    <div className="flex flex-wrap gap-2">
                      <button type="button" title="Bold" onClick={() => editor?.chain().focus().toggleBold().run()} className={`p-2 rounded ${editor?.isActive('bold') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconBold size={16} />
                      </button>
                      <button type="button" title="Italic" onClick={() => editor?.chain().focus().toggleItalic().run()} className={`p-2 rounded ${editor?.isActive('italic') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconItalic size={16} />
                      </button>
                      <button type="button" title="Underline" onClick={() => editor?.chain().focus().toggleUnderline().run()} className={`p-2 rounded ${editor?.isActive('underline') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconUnderline size={16} />
                      </button>
                      <button type="button" title="Heading 1" onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} className={`p-2 rounded ${editor?.isActive('heading', { level: 1 }) ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <Heading1 size={16} />
                      </button>
                      <button type="button" title="Heading 2" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={`p-2 rounded ${editor?.isActive('heading', { level: 2 }) ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <Heading2 size={16} />
                      </button>
                      <button type="button" title="Heading 3" onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className={`p-2 rounded ${editor?.isActive('heading', { level: 3 }) ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <Heading3 size={16} />
                      </button>
                      <button type="button" title="Bullet List" onClick={() => editor?.chain().focus().toggleBulletList().run()} className={`p-2 rounded ${editor?.isActive('bulletList') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconList size={16} />
                      </button>
                      <button type="button" title="Numbered List" onClick={() => editor?.chain().focus().toggleOrderedList().run()} className={`p-2 rounded ${editor?.isActive('orderedList') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconListOrdered size={16} />
                      </button>
                      <button type="button" title="Quote" onClick={() => editor?.chain().focus().toggleBlockquote().run()} className={`p-2 rounded ${editor?.isActive('blockquote') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconQuote size={16} />
                      </button>
                      <button type="button" title="Code Block" onClick={() => editor?.chain().focus().toggleCodeBlock().run()} className={`p-2 rounded ${editor?.isActive('codeBlock') ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}>
                        <IconCode size={16} />
                      </button>
                      <button type="button" title="Link" onClick={() => {
                        const url = prompt('Enter URL');
                        if (!url) return;
                        editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
                      }} className="p-2 rounded bg-white text-gray-700">
                        <IconLink size={16} />
                      </button>
                      <button type="button" title="Upload Image" onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = 'image/*';
                        input.onchange = (e) => {
                          const file = (e.target as HTMLInputElement).files?.[0];
                          if (file) handleImageUpload(file);
                        };
                        input.click();
                      }} className="p-2 rounded bg-white text-gray-700">
                        <IconImage size={16} />
                      </button>
                      <button type="button" title="Embed YouTube" onClick={insertYouTubeEmbed} className="p-2 rounded bg-white text-gray-700">
                        <IconYoutube size={16} />
                      </button>
                      <button type="button" title="Embed Figma" onClick={insertFigmaEmbed} className="px-3 py-2 rounded bg-white text-gray-700 text-sm">
                        Figma
                      </button>
                      <button type="button" title="Table" onClick={() => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} className="p-2 rounded bg-white text-gray-700">
                        <IconTable size={16} />
                      </button>
                      <button type="button" title="Horizontal Rule" onClick={() => editor?.chain().focus().setHorizontalRule().run()} className="p-2 rounded bg-white text-gray-700">
                        <IconMinus size={16} />
                      </button>
                    </div>
                  </div>
                  <EditorContent editor={editor} className="p-4 min-h-[400px] prose max-w-none" />
                </div>
                <div className="border border-gray-300 rounded-md p-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Live Preview</h3>
                  <div className="prose max-w-none min-h-[400px]" dangerouslySetInnerHTML={{ __html: editorContent || editor?.getHTML() || '' }} />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => router.push('/blog-manage')}
                className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <IconSave size={16} />
                {isLoading ? 'Updating...' : 'Update Blog Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Back Button - Sticky at bottom */}
      <BackButton />
    </div>
  );
} 