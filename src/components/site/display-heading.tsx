import { cn } from "@/lib/utils";

/**
 * Massive display heading in the belgradearbor style: serif display face,
 * uppercase, tight leading, viewport-scaled via className (e.g. text-[10.5vw]).
 */
export function DisplayHeading({
  as: Tag = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "font-display uppercase leading-[0.95] tracking-tight text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
