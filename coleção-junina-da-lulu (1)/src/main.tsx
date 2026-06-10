import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent third-party script crashes from circular references / serializing React DOM elements (e.g. UTMify, Clarity, Meta Pixel)
try {
  const _global = typeof window !== 'undefined' ? window : globalThis;
  const originalStringify = JSON.stringify;
  _global.JSON.stringify = function (value: any, replacer?: any, space?: any): string {
    const seen = new WeakSet();
    const safeReplacer = function (key: string, val: any) {
      if (val && typeof val === 'object') {
        if (
          (typeof Node !== 'undefined' && val instanceof Node) ||
          (typeof Window !== 'undefined' && val instanceof Window) ||
          (typeof Event !== 'undefined' && val instanceof Event) ||
          ('nodeType' in val && typeof val.nodeType === 'number')
        ) {
          return '[HTMLElement]';
        }
        if (seen.has(val)) {
          return '[Circular]';
        }
        seen.add(val);
      }
      if (typeof replacer === 'function') {
        return replacer(key, val);
      }
      return val;
    };

    try {
      if (Array.isArray(replacer)) {
        const keyList = replacer;
        return originalStringify(value, function (k, v) {
          if (v && typeof v === 'object') {
            if (
              (typeof Node !== 'undefined' && v instanceof Node) ||
              (typeof Window !== 'undefined' && v instanceof Window) ||
              (typeof Event !== 'undefined' && v instanceof Event) ||
              ('nodeType' in v && typeof v.nodeType === 'number')
            ) {
              return '[HTMLElement]';
            }
            if (seen.has(v)) return '[Circular]';
            seen.add(v);
          }
          return keyList.includes(k) ? v : undefined;
        }, space);
      }
      return originalStringify(value, safeReplacer, space);
    } catch (err) {
      return '"[Serialization Error]"';
    }
  };
} catch (e) {
  // Silent fallback
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
