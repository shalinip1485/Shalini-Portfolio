"use client";
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function DebugStoragePage() {
  const [debugInfo, setDebugInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testStorage = async () => {
    setLoading(true);
    try {
      console.log('Testing Supabase storage...');
      
      // Test 1: List buckets
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
      console.log('Buckets:', buckets);
      console.log('Bucket error:', bucketError);

      // Test 2: Check specific bucket
      const blogImagesBucket = buckets?.find(bucket => bucket.name === 'blog-images');
      console.log('blog-images bucket:', blogImagesBucket);

      // Test 3: Try to list files in bucket
      let files = null;
      let filesError = null;
      if (blogImagesBucket) {
        const { data: filesData, error: filesErr } = await supabase.storage
          .from('blog-images')
          .list();
        files = filesData;
        filesError = filesErr;
        console.log('Files in bucket:', files);
        console.log('Files error:', filesError);
      }

      setDebugInfo({
        buckets,
        bucketError,
        blogImagesBucket,
        files,
        filesError,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('Debug error:', error);
      setDebugInfo({
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">Storage Debug Page</h1>
          
          <button
            onClick={testStorage}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Storage Connection'}
          </button>

          {debugInfo && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">Debug Results:</h2>
              <div className="bg-gray-100 p-4 rounded-md">
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(debugInfo, null, 2)}
                </pre>
              </div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Troubleshooting Steps:</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Check if your environment variables are correct</li>
              <li>Verify the bucket exists in your Supabase dashboard</li>
              <li>Check if storage policies are set up correctly</li>
              <li>Ensure you're using the correct project</li>
              <li>Check browser console for additional errors</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
