"use client";

/** Uses the logo SVG from img folder (public/img/logo.svg). */
export default function InstagramLogo({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <img
      src="/img/logo.svg"
      alt="Instagram"
      className={className}
    />
  );
}
