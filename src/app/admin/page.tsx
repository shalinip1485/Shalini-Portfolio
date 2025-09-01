"use client";
import Link from 'next/link';
import { 
  BookOpen, 
  Palette, 
  ArrowRight,
  Lock
} from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="min-h-screen gray-bg py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Access</h1>
            <p className="text-gray-600">Manage your portfolio content</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Blog Management */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold">Blog Management</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Create, edit, and manage your blog posts. Upload images and organize content.
              </p>
              <Link
                href="/blog-manage"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
              >
                Access Blog Management
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Personal Works Management */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-semibold">Personal Works</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Manage your personal design works. Upload images and control grid layout.
              </p>
              <Link
                href="/personal-works-manage"
                className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium"
              >
                Access Works Management
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Quick Access URLs:</p>
              <div className="flex flex-wrap justify-center gap-4 text-xs">
                <code className="bg-gray-100 px-2 py-1 rounded">
                  /blog-manage
                </code>
                <code className="bg-gray-100 px-2 py-1 rounded">
                  /personal-works-manage
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 