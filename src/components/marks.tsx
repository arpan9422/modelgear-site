import { cn } from "@/lib/utils";

export function GearMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <path
        d="M9 4v7c0 6 14 4 14 10v7"
        fill="none"
        stroke="var(--heavy)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="23" cy="5" r="3.5" fill="var(--light)" />
    </svg>
  );
}

/** A company's mark in the colour of the text around it. Its name always stands beside it. */
export function Logo({ name, className }: { name: string; className?: string }) {
  const mask = `url(/logos/${name}.svg) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-5 shrink-0 bg-current", className)}
      style={{ mask, WebkitMask: mask }}
    />
  );
}
