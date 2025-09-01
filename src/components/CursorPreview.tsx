"use client";

import { useEffect, useState } from "react";

export default function CursorPreview() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const show = () => setVisible(true);
    const hide = () => setVisible(false);

    window.addEventListener("mousemove", move);

    const targets = document.querySelectorAll(".hover-preview");

    targets.forEach((el) => {
      el.addEventListener("mouseenter", show);
      el.addEventListener("mouseleave", hide);
      (el as HTMLElement).style.cursor = "none"; // ✅ hide default cursor
    });

    // Reset on cleanup
    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", show);
        el.removeEventListener("mouseleave", hide);
        (el as HTMLElement).style.cursor = ""; // ✅ reset cursor safely
      });
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed z-[1000] transition-opacity duration-200 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        top: pos.y - 50,
        left: pos.x - 50,
        width: 100,
        height: 100,
      }}
    >
      <div className="w-full h-full rounded-full backdrop-blur-md bg-white/60 border border-white/50 flex items-center justify-center text-sm font-semibold text-black shadow-md">
        Preview
      </div>
    </div>
  );
}
