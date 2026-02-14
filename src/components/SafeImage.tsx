"use client";

import { useState, useEffect } from "react";

export default function SafeImage({
  filename,
  alt = "",
  className = "",
  priority,
  ...props
}: {
  filename: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  [key: string]: unknown;
}) {
  const [src, setSrc] = useState(`/images/${filename}`);
  const [error, setError] = useState(false);

  useEffect(() => {
    setSrc(`${typeof window !== "undefined" ? window.location.origin : ""}/images/${filename}`);
  }, [filename]);

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-stone-200 text-stone-500 text-sm ${className}`}>
        {filename}
      </div>
    );
  }

  // Don't pass `priority` to native <img> — it's only valid on next/image
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  );
}
