
// @ts-ignore
import type { ReportHandler } from 'web-vitals';


const reportWebVitals = (onPerfEntry?: any) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    import('web-vitals').then((webVitals) => {
      webVitals.onCLS?.(onPerfEntry);
      webVitals.onINP?.(onPerfEntry);
      webVitals.onFCP?.(onPerfEntry);
      webVitals.onLCP?.(onPerfEntry);
      webVitals.onTTFB?.(onPerfEntry);
    });
  }
};

export default reportWebVitals;
