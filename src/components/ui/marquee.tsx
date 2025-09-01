"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  children: React.ReactNode;
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  vertical = false,
  children,
  repeat = 1,
}: MarqueeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => {
    if (pauseOnHover) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      setIsHovered(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Gradient fade effects */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
      <div
        className={cn(
          "flex",
          vertical ? "flex-col" : "flex-row",
          vertical 
            ? (reverse ? "animate-marquee-vertical-reverse" : "animate-marquee-vertical")
            : (reverse ? "animate-marquee-reverse" : "animate-marquee"),
          isHovered && pauseOnHover && "animation-paused"
        )}
        style={{
          animationDuration: `${vertical ? "20s" : "30s"}`,
        }}
      >
        {Array.from({ length: repeat }, (_, i) => (
          <div
            key={i}
            className={cn(
              "flex",
              vertical ? "flex-col" : "flex-row"
            )}
          >
            {children}
          </div>
        ))}
      </div>
      <div
        className={cn(
          "flex",
          vertical ? "flex-col" : "flex-row",
          vertical 
            ? (reverse ? "animate-marquee-vertical-reverse" : "animate-marquee-vertical")
            : (reverse ? "animate-marquee-reverse" : "animate-marquee"),
          isHovered && pauseOnHover && "animation-paused"
        )}
        style={{
          animationDuration: `${vertical ? "20s" : "30s"}`,
        }}
      >
        {Array.from({ length: repeat }, (_, i) => (
          <div
            key={i}
            className={cn(
              "flex",
              vertical ? "flex-col" : "flex-row"
            )}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

// 3D Marquee variant
export function Marquee3D({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  repeat = 1,
}: Omit<MarqueeProps, "vertical">) {
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => {
    if (pauseOnHover) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      setIsHovered(false);
    }
  };

  return (
    <div
      className={cn(
        "relative flex overflow-hidden perspective-1000",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Gradient fade effects */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
      <div
        className={cn(
          "flex animate-marquee-3d",
          reverse && "animate-marquee-3d-reverse",
          isHovered && pauseOnHover && "animation-paused"
        )}
        style={{
          animationDuration: "40s",
        }}
      >
        {Array.from({ length: repeat }, (_, i) => (
          <div key={i} className="flex">
            {children}
          </div>
        ))}
      </div>
      <div
        className={cn(
          "flex animate-marquee-3d",
          reverse && "animate-marquee-3d-reverse",
          isHovered && pauseOnHover && "animation-paused"
        )}
        style={{
          animationDuration: "40s",
        }}
      >
        {Array.from({ length: repeat }, (_, i) => (
          <div key={i} className="flex">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
} 