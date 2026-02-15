"use client";

/** Instagram camera icon (gradient) - used as large graphic on left panel */
export function InstagramCameraIcon({ className = "w-48 h-48" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 174 174"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="camGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect width="174" height="174" rx="42" stroke="url(#camGrad)" strokeWidth="4" fill="none" />
      <circle cx="87" cy="87" r="38" stroke="white" strokeWidth="4" fill="none" />
      <circle cx="87" cy="87" r="12" fill="white" />
      <circle cx="135" cy="45" r="8" fill="white" />
    </svg>
  );
}
