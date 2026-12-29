import React, { useId } from 'react';

export default function ToolIcon({ id, className = 'w-5 h-5' }) {
  const uid = useId().replace(/:/g, '');
  const geminiGradId = `gem-icon-${uid}`;
  switch (id) {
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" fill="#0ACF83" />
          <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#A259FF" />
          <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z" fill="#F24E1E" />
          <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" fill="#FF7262" />
          <path d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" fill="#1ABCFE" />
        </svg>
      );
    case 'framer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 2h14v6.667h-7L5 2zm0 6.667h7l7 6.666H5V8.667zm0 6.666h7V22l-7-6.667z" fill="#FFFFFF" />
        </svg>
      );
    case 'sketch':
      return (
        <svg viewBox="0 0 24 24" fill="#FDB300" className={className} aria-hidden="true">
          <path d="M12.28 2.1l7.62 4.4c.3.17.48.49.48.83v8.34c0 .34-.18.66-.48.83l-7.62 4.4c-.3.17-.68.17-.98 0l-7.62-4.4a.96.96 0 01-.48-.83V7.33c0-.34.18-.66.48-.83l7.62-4.4c.3-.17.68-.17.98 0z" />
          <path d="M12 7.5l-5 2.89V15l5 2.89 5-2.89v-4.61L12 7.5z" fill="#EA6C00" />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#00C4CC" />
          <path d="M15.6 14.3c-.6 1.1-1.8 1.9-3.2 1.9-2.2 0-3.8-1.7-3.8-4.1 0-2.5 1.6-4.3 3.9-4.3 1.3 0 2.3.6 2.8 1.5l-1.5.9c-.3-.5-.8-.8-1.4-.8-1.2 0-2 1.1-2 2.7 0 1.5.8 2.5 2 2.5.7 0 1.2-.3 1.6-1l1.6.7z" fill="#FFFFFF" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="#FFFFFF" className={className} aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'cursor':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#1F1F1F" stroke="#3A3A3A" />
          <path d="M12 4.5l6.5 3.75v7.5L12 19.5l-6.5-3.75v-7.5L12 4.5z" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M12 12l6.5-3.75M12 12v7.5M12 12L5.5 8.25" stroke="#A3A3A3" strokeWidth="1.2" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#D97757" />
          <path d="M12 5.2v13.6M5.2 12h13.6M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#17171F" />
          <path d="M12 4l1.9 4.6L18.5 10.5l-4.6 1.9L12 17l-1.9-4.6-4.6-1.9 4.6-1.9L12 4z" fill={`url(#${geminiGradId})`} />
          <defs>
            <linearGradient id={geminiGradId} x1="5" y1="4" x2="19" y2="17" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="0.55" stopColor="#A78BFA" />
              <stop offset="1" stopColor="#F472B6" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'codex':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#10A37F" />
          <path d="M8.5 8.5l-2.8 3.5 2.8 3.5M15.5 8.5l2.8 3.5-2.8 3.5M13.2 7.5l-2.4 9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'stitch':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#2563EB" />
          <path d="M7.5 7.5l4 4.5-4 4.5M12.5 7.5H17v9h-4.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'lovable':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#1E1E1E" stroke="#333333" />
          <path d="M12 18.2c-.25 0-.5-.1-.7-.28C8.3 15.6 5.4 13 5.4 9.7c0-2.1 1.6-3.7 3.6-3.7 1.25 0 2.35.62 3 1.55.65-.93 1.75-1.55 3-1.55 2 0 3.6 1.6 3.6 3.7 0 3.3-2.9 5.9-5.9 8.22-.2.18-.45.28-.7.28z" fill="#FF4F64" />
        </svg>
      );
    case 'antigravity':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#A1A1AA" strokeWidth="1.4" />
          <path d="M7.5 16L12 6.5l4.5 9.5M9.5 13.5h5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
