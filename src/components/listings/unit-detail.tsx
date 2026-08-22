"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Property } from "@/data/properties";

export default function UnitDetail({ property }: { property: Property }) {
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in this context — fail silently.
    }
  };

  return (
    <div>
      <img
        src={property.images[activeImage]}
        alt={property.title}
        className="aspect-[4/3] w-full rounded-2xl object-cover"
      />
      <div className="mt-4 flex flex-wrap gap-3">
        {property.images.map((image, i) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              "overflow-hidden rounded-xl border-2",
              activeImage === i ? "border-golden" : "border-transparent",
            )}
          >
            <img src={image} alt={`${property.title} image ${i + 1}`} className="h-16 w-20 object-cover" />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={handleShare}
        className="mt-6 rounded-full border border-forest-dark/30 px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-forest/10"
      >
        {copied ? "Copied!" : "Share"}
      </button>
    </div>
  );
}
