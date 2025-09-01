"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function ScrollToTop() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Force scroll to top on every pathname change
    const scrollToTop = () => {
      // Multiple approaches to ensure it works with Next.js
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Also try scrolling the main element if it exists
      const mainElement = document.querySelector('main');
      if (mainElement) {
        mainElement.scrollTop = 0;
      }

      // Force scroll on any scrollable container
      const scrollableElements = document.querySelectorAll('[data-scrollable]');
      scrollableElements.forEach(element => {
        if (element instanceof HTMLElement) {
          element.scrollTop = 0;
        }
      });
    };

    // Immediate scroll
    scrollToTop();

    // Also try after a small delay to handle any async rendering
    const timeoutId = setTimeout(scrollToTop, 100);
    
    // And after a longer delay to handle any lazy loading
    const longTimeoutId = setTimeout(scrollToTop, 500);

    // And after an even longer delay for any dynamic content
    const extraTimeoutId = setTimeout(scrollToTop, 1000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(longTimeoutId);
      clearTimeout(extraTimeoutId);
    };
  }, [pathname]);

  // Additional effect for initial load and navigation events
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Handle initial page load
    scrollToTop();

    // Handle when page becomes visible (back/forward navigation)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        scrollToTop();
      }
    };

    // Handle popstate (browser back/forward)
    const handlePopState = () => {
      setTimeout(scrollToTop, 0);
    };

    // Handle focus events (when user returns to tab)
    const handleFocus = () => {
      scrollToTop();
    };

    // Handle any click events that might trigger navigation
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('[role="link"]')) {
        setTimeout(scrollToTop, 0);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
} 