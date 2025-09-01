#!/usr/bin/env node

/**
 * Test Supabase Storage Setup
 * 
 * This script tests if your Supabase storage is properly configured
 * for blog image uploads.
 * 
 * Usage: node scripts/test-storage.js
 */

const { createClient } = require('@supabase/supabase-js');

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing environment variables!');
  console.log('Please set:');
  console.log('  NEXT_PUBLIC_SUPABASE_URL');
  console.log('  NEXT_PUBLIC_SUPABASE_ANON_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testStorage() {
  console.log('🧪 Testing Supabase Storage Setup...\n');

  try {
    // 1. Test bucket existence
    console.log('1. Checking if blog-images bucket exists...');
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
    
    if (bucketError) {
      console.error('❌ Error listing buckets:', bucketError);
      return;
    }

    const blogImagesBucket = buckets.find(bucket => bucket.name === 'blog-images');
    
    if (!blogImagesBucket) {
      console.error('❌ blog-images bucket not found!');
      console.log('Please create the bucket in your Supabase dashboard:');
      console.log('  - Go to Storage');
      console.log('  - Create new bucket');
      console.log('  - Name: blog-images');
      console.log('  - Public: Yes');
      return;
    }

    console.log('✅ blog-images bucket found');
    console.log(`   Public: ${blogImagesBucket.public}`);
    console.log(`   Created: ${blogImagesBucket.created_at}`);

    // 2. Test file upload (create a simple test file)
    console.log('\n2. Testing file upload...');
    
    // Create a simple test image (1x1 pixel PNG)
    const testImageData = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
    const testFile = new File([testImageData], 'test.png', { type: 'image/png' });

    const testFileName = `test-${Date.now()}.png`;
    const testFilePath = `blog-images/${testFileName}`;

    const { error: uploadError, data: uploadData } = await supabase.storage
      .from('blog-images')
      .upload(testFilePath, testFile, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('❌ Upload failed:', uploadError);
      console.log('\nPossible solutions:');
      console.log('1. Check storage policies in Supabase dashboard');
      console.log('2. Run the storage setup SQL script');
      console.log('3. Verify your API keys are correct');
      return;
    }

    console.log('✅ Test file uploaded successfully');
    console.log(`   File: ${uploadData.path}`);

    // 3. Test public URL generation
    console.log('\n3. Testing public URL generation...');
    const { data: urlData } = supabase.storage
      .from('blog-images')
      .getPublicUrl(testFilePath);

    console.log('✅ Public URL generated');
    console.log(`   URL: ${urlData.publicUrl}`);

    // 4. Test file deletion
    console.log('\n4. Cleaning up test file...');
    const { error: deleteError } = await supabase.storage
      .from('blog-images')
      .remove([testFilePath]);

    if (deleteError) {
      console.error('⚠️  Could not delete test file:', deleteError);
    } else {
      console.log('✅ Test file deleted');
    }

    // 5. Summary
    console.log('\n🎉 Storage test completed successfully!');
    console.log('Your Supabase storage is properly configured for blog image uploads.');

  } catch (error) {
    console.error('❌ Test failed:', error);
    console.log('\nTroubleshooting steps:');
    console.log('1. Check your environment variables');
    console.log('2. Verify Supabase project settings');
    console.log('3. Run the storage setup SQL script');
    console.log('4. Check browser console for detailed errors');
  }
}

// Run the test
testStorage();
