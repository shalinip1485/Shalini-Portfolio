import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Utility function to decode HTML entities
export function decodeHtmlEntities(html: string): string {
  if (!html) return html;
  
  try {
    // Check if content contains HTML entities
    if (html.includes('&lt;') || html.includes('&gt;') || html.includes('&amp;')) {
      const textarea = document.createElement('textarea');
      textarea.innerHTML = html;
      return textarea.value;
    }
    return html;
  } catch (error) {
    console.error('Error decoding HTML entities:', error);
    return html;
  }
}

// Server-side safe HTML entity decoder
export function decodeHtmlEntitiesServer(html: string): string {
  if (!html) return html;
  
  try {
    // Check if content contains HTML entities
    if (html.includes('&lt;') || html.includes('&gt;') || html.includes('&amp;')) {
      return html
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
    }
    return html;
  } catch (error) {
    console.error('Error decoding HTML entities:', error);
    return html;
  }
}

// Clean Figma URLs - remove HTML entities, anchor tags, and iframe src
export function cleanFigmaUrl(url: string): string {
  if (!url) return url;
  
  let cleanUrl = url.trim();
  
  // Handle @ prefix for direct embed URLs
  if (cleanUrl.startsWith('@')) {
    cleanUrl = cleanUrl.substring(1);
  }
  
  // Remove HTML entities if present
  if (cleanUrl.includes('&lt;') || cleanUrl.includes('&gt;') || cleanUrl.includes('&amp;')) {
    cleanUrl = cleanUrl
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }
  
  // Extract URL from anchor tag if present
  const anchorMatch = cleanUrl.match(/href="([^"]+)"/);
  if (anchorMatch) {
    cleanUrl = anchorMatch[1];
  }
  
  // Extract URL from iframe src if present
  const iframeMatch = cleanUrl.match(/src="([^"]+)"/);
  if (iframeMatch) {
    cleanUrl = iframeMatch[1];
  }
  
  // Additional cleaning for complex HTML entity patterns
  if (cleanUrl.includes('&lt;a target=') || cleanUrl.includes('&lt;a target=')) {
    // Extract URL from complex HTML entity patterns
    const urlMatch = cleanUrl.match(/href="([^"]+)"/);
    if (urlMatch) {
      cleanUrl = urlMatch[1];
    }
  }
  
  // Clean up any remaining HTML entities
  cleanUrl = cleanUrl
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  
  return cleanUrl;
}

// Validate if Figma URL is accessible
export async function validateFigmaUrl(url: string): Promise<boolean> {
  try {
    // Create a test iframe to check if the URL loads
    const testIframe = document.createElement('iframe');
    testIframe.style.display = 'none';
    testIframe.src = url;
    
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        resolve(false);
      }, 5000); // 5 second timeout
      
      testIframe.onload = () => {
        clearTimeout(timeout);
        document.body.removeChild(testIframe);
        resolve(true);
      };
      
      testIframe.onerror = () => {
        clearTimeout(timeout);
        if (document.body.contains(testIframe)) {
          document.body.removeChild(testIframe);
        }
        resolve(false);
      };
      
      document.body.appendChild(testIframe);
    });
  } catch (error) {
    console.error('Error validating Figma URL:', error);
    return false;
  }
}
