import Link from "next/link";
import { cn } from "@/lib/utils";

const variantClasses: Record<PillButtonVariant, string> = {
  outline: "border border-forest-dark/60 text-forest-dark hover:bg-forest/20",
  lightOutline: "border border-forest text-sand hover:bg-forest/40",
  gold: "border border-golden text-golden hover:bg-golden/20",
  solid: "bg-forest text-sand hover:bg-forest-deep",
};

type PillButtonVariant = "outline" | "lightOutline" | "gold" | "solid";

/**
 * Pill-shaped uppercase button with the belgradearbor "roll-up" hover:
 * the label slides up and a second copy scrolls in from below.
 */
export function PillButton({
  label,
  href,
  onClick,
  type = "button",
  variant = "outline",
  className,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: PillButtonVariant;
  className?: string;
}) {
  const cls = cn(
    "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300",
    variantClasses[variant],
    className,
  );
  // aria-label keeps the accessible name clean: the roll-up effect renders the
  // label twice (visible copy + CSS ::after clone), which would otherwise be
  // announced as "Inquire Inquire".
  const inner = (
    <span className="text-roll-up" aria-hidden="true">
      <span data-label={label}>{label}</span>
    </span>
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={label} className={cls}>
      {inner}
    </button>
  );
}
