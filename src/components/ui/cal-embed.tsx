"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export function CalEmbed() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ "namespace": "15min" });
      cal("ui", {
        "cssVarsPerTheme": {
          "light": {
            "cal-brand": "#07BEB8"
          },
          "dark": {
            "cal-brand": "#07BEB8"
          }
        },
        "hideEventTypeDetails": false,
        "layout": "month_view"
      });
    })();
  }, []);

  return null;
}

export function CalButton({ 
  children, 
  className = "",
  ...props 
}: { 
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <button
      className={className}
      data-cal-namespace="15min"
      data-cal-link="shalini-p-wvcg8z/15min"
      data-cal-config='{"layout":"month_view"}'
      {...props}
    >
      {children}
    </button>
  );
} 