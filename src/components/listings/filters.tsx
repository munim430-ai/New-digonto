"use client";

import { cn } from "@/lib/utils";

const PURPOSE_OPTIONS = [
  { label: "All", value: "All" },
  { label: "Buy", value: "buy" },
  { label: "Rent", value: "rent" },
  { label: "Commercial", value: "commercial" },
  { label: "Plot", value: "plot" },
];

const AREA_OPTIONS = [
  "All",
  "Gulshan",
  "Banani",
  "Baridhara",
  "Uttara",
  "Purbachal",
  "Kawran Bazar",
];

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition-colors",
        active
          ? "border-forest bg-forest text-sand"
          : "border-forest-dark/30 text-forest-dark hover:bg-forest/10",
      )}
    >
      {label}
    </button>
  );
}

export default function Filters({
  purpose,
  area,
  onPurpose,
  onArea,
}: {
  purpose: string;
  area: string;
  onPurpose: (value: string) => void;
  onArea: (value: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-4 text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
          Type
        </span>
        {PURPOSE_OPTIONS.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            active={purpose === option.value}
            onClick={() => onPurpose(option.value)}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-4 text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
          Area
        </span>
        {AREA_OPTIONS.map((option) => (
          <Chip
            key={option}
            label={option}
            active={area === option}
            onClick={() => onArea(option)}
          />
        ))}
      </div>
    </div>
  );
}
