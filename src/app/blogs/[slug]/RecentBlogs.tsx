"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase, Blog } from '@/lib/supabase';
import BlogCard from '@/components/BlogCard';

export default function RecentBlogs({ currentSlug }: { currentSlug: string }) {
  const [items, setItems] = useState<Blog[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('id, slug, title, description, thumbnail_url, cover_image_url, created_at, content')
          .neq('slug', currentSlug)
          .order('created_at', { ascending: false })
          .limit(3);
        
        if (error) {
          console.error('Error fetching recent blogs:', error);
          setItems([]);
        } else {
          setItems((data as Blog[]) || []);
        }
      } catch (error) {
        console.error('Error fetching recent blogs:', error);
        setItems([]);
      }
    })();
  }, [currentSlug]);

  if (!items.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((b) => (
        <BlogCard key={b.id} blog={b} />
      ))}
    </div>
  );
}