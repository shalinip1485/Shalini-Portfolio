"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // ✅ Import pathname
import { supabase, Blog } from "@/lib/supabase";
import BlogCard from "@/components/BlogCard";
import { BackButton } from "@/components/ui/back-button";
import { ArrowRight } from "lucide-react";

export default function RecentBlogsSection() {
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname(); // ✅ Get current path

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3);

        if (error) {
          console.error("Error fetching blogs:", error);
          setRecentBlogs([]);
          return;
        }

        setRecentBlogs(data || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setRecentBlogs([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecentBlogs();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full bg-white py-8 sm:py-12 lg:py-16 lg:px-12">
        <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-0">
          <p className="graytext mb-4">[05] — My Writings</p>
          <h1 className="custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8 text-black">The Creative Corner</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 sm:mt-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-[320px] rounded-lg mb-4"></div>
                <div className="bg-gray-200 h-6 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 rounded"></div>
              </div>
            ))}
          </div>
          
          {/* Show Continue Exploring button only on landing page during loading */}
          {pathname === "/" && (
            <div className="text-center mt-8">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-400 rounded-lg">
                Continue Exploring
                <ArrowRight size={20} />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-8 sm:py-12 lg:py-16 lg:px-12">
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-0">
        <p className="graytext mb-4">[08] — My Writings</p>
        <h1 className="custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8 text-black">The Creative Corner</h1>

        {recentBlogs.length === 0 ? (
          <p className="text-center text-gray-600">No blog posts yet.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 sm:mt-16">
              {recentBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            {/* Show Continue Exploring button only on landing page, BackButton on dedicated blogs page */}
            {pathname === "/" ? (
              <div className="text-center mt-8">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Continue Exploring
                  <ArrowRight size={20} />
                </Link>
              </div>
            ) : (
              <BackButton />
            )}
          </>
        )}
      </div>
    </div>
  );
}
