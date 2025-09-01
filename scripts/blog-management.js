#!/usr/bin/env node

/**
 * Blog Management Scripts for Portfolio Project
 * 
 * This script provides various utilities for managing blogs:
 * - Create new blog posts
 * - List all blogs
 * - Delete blogs
 * - Update blog metadata
 * - Generate slugs
 * - Validate blog data
 * 
 * Usage:
 *   node scripts/blog-management.js [command] [options]
 * 
 * Commands:
 *   create    - Create a new blog post
 *   list      - List all blog posts
 *   delete    - Delete a blog post by slug
 *   update    - Update blog metadata
 *   validate  - Validate blog data
 *   help      - Show this help message
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Configuration
const BLOG_PASSWORD = 'myblogcorner';
const BLOG_DIR = path.join(__dirname, '../src/app/blogs');
const BLOG_MANAGE_DIR = path.join(__dirname, '../src/app/blog-manage');

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Utility functions
const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

const validateBlogData = (data) => {
  const errors = [];
  
  if (!data.title || data.title.trim().length === 0) {
    errors.push('Title is required');
  }
  
  if (!data.description || data.description.trim().length === 0) {
    errors.push('Description is required');
  }
  
  if (!data.slug || data.slug.trim().length === 0) {
    errors.push('Slug is required');
  }
  
  if (data.slug && !/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push('Slug can only contain lowercase letters, numbers, and hyphens');
  }
  
  if (!data.content || data.content.trim().length === 0) {
    errors.push('Content is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

const createBlogTemplate = (data) => {
  const timestamp = new Date().toISOString();
  
  return {
    id: `blog_${Date.now()}`,
    slug: data.slug,
    title: data.title,
    description: data.description,
    thumbnail_url: data.thumbnail_url || '',
    cover_image_url: data.cover_image_url || '',
    content: data.content,
    created_at: timestamp
  };
};

// Command functions
async function createBlog() {
  console.log('\n📝 Creating a new blog post...\n');
  
  try {
    const title = await question('Blog title: ');
    const description = await question('Blog description: ');
    const slug = await question(`Slug (auto-generated: ${generateSlug(title)}): `) || generateSlug(title);
    const thumbnailUrl = await question('Thumbnail URL (optional): ');
    const coverImageUrl = await question('Cover image URL (optional): ');
    
    console.log('\nEnter blog content (press Enter twice to finish):');
    let content = '';
    let line;
    
    while ((line = await question('')) !== '') {
      content += line + '\n';
    }
    
    const blogData = {
      title: title.trim(),
      description: description.trim(),
      slug: slug.trim(),
      thumbnail_url: thumbnailUrl.trim(),
      cover_image_url: coverImageUrl.trim(),
      content: content.trim()
    };
    
    // Validate data
    const validation = validateBlogData(blogData);
    if (!validation.isValid) {
      console.log('\n❌ Validation errors:');
      validation.errors.forEach(error => console.log(`  - ${error}`));
      return;
    }
    
    // Create blog template
    const blogTemplate = createBlogTemplate(blogData);
    
    // Save to JSON file (for reference)
    const blogFile = path.join(BLOG_DIR, `${blogTemplate.slug}.json`);
    fs.writeFileSync(blogFile, JSON.stringify(blogTemplate, null, 2));
    
    console.log('\n✅ Blog post created successfully!');
    console.log(`📁 Blog data saved to: ${blogFile}`);
    console.log('\n📋 Next steps:');
    console.log('1. Add the blog to your Supabase database');
    console.log('2. Upload images to your storage bucket');
    console.log('3. Access the blog at: /blogs/' + blogTemplate.slug);
    
  } catch (error) {
    console.error('❌ Error creating blog:', error.message);
  }
}

async function listBlogs() {
  console.log('\n📚 Listing all blog posts...\n');
  
  try {
    if (!fs.existsSync(BLOG_DIR)) {
      console.log('No blogs directory found.');
      return;
    }
    
    const files = fs.readdirSync(BLOG_DIR)
      .filter(file => file.endsWith('.json'))
      .sort((a, b) => {
        const aStat = fs.statSync(path.join(BLOG_DIR, a));
        const bStat = fs.statSync(path.join(BLOG_DIR, b));
        return bStat.mtime.getTime() - aStat.mtime.getTime();
      });
    
    if (files.length === 0) {
      console.log('No blog posts found.');
      return;
    }
    
    console.log(`Found ${files.length} blog post(s):\n`);
    
    files.forEach((file, index) => {
      const blogData = JSON.parse(fs.readFileSync(path.join(BLOG_DIR, file), 'utf8'));
      const date = new Date(blogData.created_at).toLocaleDateString();
      
      console.log(`${index + 1}. ${blogData.title}`);
      console.log(`   Slug: ${blogData.slug}`);
      console.log(`   Created: ${date}`);
      console.log(`   Description: ${blogData.description.substring(0, 100)}${blogData.description.length > 100 ? '...' : ''}`);
      console.log('');
    });
    
  } catch (error) {
    console.error('❌ Error listing blogs:', error.message);
  }
}

async function deleteBlog() {
  console.log('\n🗑️  Deleting a blog post...\n');
  
  try {
    const slug = await question('Enter blog slug to delete: ');
    
    if (!slug.trim()) {
      console.log('❌ Slug is required');
      return;
    }
    
    const blogFile = path.join(BLOG_DIR, `${slug}.json`);
    
    if (!fs.existsSync(blogFile)) {
      console.log('❌ Blog post not found');
      return;
    }
    
    const confirm = await question(`Are you sure you want to delete "${slug}"? (yes/no): `);
    
    if (confirm.toLowerCase() !== 'yes') {
      console.log('❌ Deletion cancelled');
      return;
    }
    
    fs.unlinkSync(blogFile);
    console.log('✅ Blog post deleted successfully!');
    
  } catch (error) {
    console.error('❌ Error deleting blog:', error.message);
  }
}

async function updateBlog() {
  console.log('\n✏️  Updating blog metadata...\n');
  
  try {
    const slug = await question('Enter blog slug to update: ');
    
    if (!slug.trim()) {
      console.log('❌ Slug is required');
      return;
    }
    
    const blogFile = path.join(BLOG_DIR, `${slug}.json`);
    
    if (!fs.existsSync(blogFile)) {
      console.log('❌ Blog post not found');
      return;
    }
    
    const blogData = JSON.parse(fs.readFileSync(blogFile, 'utf8'));
    
    console.log('\nCurrent blog data:');
    console.log(`Title: ${blogData.title}`);
    console.log(`Description: ${blogData.description}`);
    console.log(`Slug: ${blogData.slug}`);
    console.log(`Thumbnail: ${blogData.thumbnail_url || 'None'}`);
    console.log(`Cover: ${blogData.cover_image_url || 'None'}`);
    
    console.log('\nEnter new values (press Enter to keep current):');
    
    const newTitle = await question(`New title (${blogData.title}): `) || blogData.title;
    const newDescription = await question(`New description (${blogData.description}): `) || blogData.description;
    const newSlug = await question(`New slug (${blogData.slug}): `) || blogData.slug;
    const newThumbnail = await question(`New thumbnail URL (${blogData.thumbnail_url || 'None'}): `) || blogData.thumbnail_url;
    const newCover = await question(`New cover URL (${blogData.cover_image_url || 'None'}): `) || blogData.cover_image_url;
    
    const updatedData = {
      ...blogData,
      title: newTitle.trim(),
      description: newDescription.trim(),
      slug: newSlug.trim(),
      thumbnail_url: newThumbnail.trim(),
      cover_image_url: newCover.trim()
    };
    
    // Validate updated data
    const validation = validateBlogData(updatedData);
    if (!validation.isValid) {
      console.log('\n❌ Validation errors:');
      validation.errors.forEach(error => console.log(`  - ${error}`));
      return;
    }
    
    // Save updated data
    fs.writeFileSync(blogFile, JSON.stringify(updatedData, null, 2));
    
    console.log('✅ Blog post updated successfully!');
    
  } catch (error) {
    console.error('❌ Error updating blog:', error.message);
  }
}

async function validateBlog() {
  console.log('\n🔍 Validating blog data...\n');
  
  try {
    const slug = await question('Enter blog slug to validate: ');
    
    if (!slug.trim()) {
      console.log('❌ Slug is required');
      return;
    }
    
    const blogFile = path.join(BLOG_DIR, `${slug}.json`);
    
    if (!fs.existsSync(blogFile)) {
      console.log('❌ Blog post not found');
      return;
    }
    
    const blogData = JSON.parse(fs.readFileSync(blogFile, 'utf8'));
    const validation = validateBlogData(blogData);
    
    console.log('Blog data validation results:\n');
    
    if (validation.isValid) {
      console.log('✅ All validations passed!');
    } else {
      console.log('❌ Validation errors found:');
      validation.errors.forEach(error => console.log(`  - ${error}`));
    }
    
    // Additional checks
    console.log('\n📊 Additional information:');
    console.log(`Title length: ${blogData.title.length} characters`);
    console.log(`Description length: ${blogData.description.length} characters`);
    console.log(`Content length: ${blogData.content.length} characters`);
    console.log(`Slug format: ${/^[a-z0-9-]+$/.test(blogData.slug) ? '✅ Valid' : '❌ Invalid'}`);
    
  } catch (error) {
    console.error('❌ Error validating blog:', error.message);
  }
}

function showHelp() {
  console.log(`
📚 Blog Management Scripts

Usage: node scripts/blog-management.js [command] [options]

Commands:
  create    Create a new blog post
  list      List all blog posts
  delete    Delete a blog post by slug
  update    Update blog metadata
  validate  Validate blog data
  help      Show this help message

Examples:
  node scripts/blog-management.js create
  node scripts/blog-management.js list
  node scripts/blog-management.js delete
  node scripts/blog-management.js update
  node scripts/blog-management.js validate

Features:
  ✅ Interactive blog creation
  ✅ Automatic slug generation
  ✅ Data validation
  ✅ JSON file management
  ✅ Metadata updates
  ✅ Content preview
`);
}

// Main execution
async function main() {
  const command = process.argv[2];
  
  console.log('🚀 Blog Management Scripts\n');
  
  switch (command) {
    case 'create':
      await createBlog();
      break;
    case 'list':
      await listBlogs();
      break;
    case 'delete':
      await deleteBlog();
      break;
    case 'update':
      await updateBlog();
      break;
    case 'validate':
      await validateBlog();
      break;
    case 'help':
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      console.log('❌ Unknown command. Use "help" to see available commands.');
      showHelp();
  }
  
  rl.close();
}

// Handle script execution
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  generateSlug,
  validateBlogData,
  createBlogTemplate
};
