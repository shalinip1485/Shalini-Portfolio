"use client";
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function TestConnectionPage() {
  const [testResult, setTestResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    try {
      // Test 1: Basic connection
      const { data: testData, error: testError } = await supabase
        .from('blogs')
        .select('count')
        .limit(1);

      // Test 2: Storage buckets
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();

      // Test 3: Environment variables (client-side)
      const envInfo = {
        hasUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
        urlContainsSupabase: process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('supabase.co'),
        hasKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
        urlPreview: process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 30) + '...'
      };

      setTestResult({
        databaseTest: { data: testData, error: testError },
        storageTest: { buckets, error: bucketError },
        environment: envInfo,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      setTestResult({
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
          <h1 className="text-3xl font-bold mb-6">Supabase Connection Test</h1>
          
          <button
            onClick={testConnection}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Connection'}
          </button>

          {testResult && (
            <div className="mt-8 space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Environment Variables:</h2>
                <div className="bg-gray-100 p-4 rounded-md">
                  <pre className="text-sm">
                    {JSON.stringify(testResult.environment, null, 2)}
                  </pre>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Database Test:</h2>
                <div className="bg-gray-100 p-4 rounded-md">
                  <pre className="text-sm">
                    {JSON.stringify(testResult.databaseTest, null, 2)}
                  </pre>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Storage Test:</h2>
                <div className="bg-gray-100 p-4 rounded-md">
                  <pre className="text-sm">
                    {JSON.stringify(testResult.storageTest, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Next Steps:</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Check if environment variables are loaded correctly</li>
              <li>Verify you're using the correct Supabase project</li>
              <li>Ensure the bucket exists in the right project</li>
              <li>Check if storage policies are set up</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
