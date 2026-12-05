import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "./icons";

// Shared top of each customer screen: optional back link, small label,
// big title and one short sentence explaining what the page is for.
export function PageHeader({
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Back",
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-5">
      {backHref && (
        <Link
          href={backHref}
          className="mb-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-stone-500 transition hover:text-brand"
        >
          <Icon name="arrow-left" className="h-4 w-4" />
          {backLabel}
        </Link>
      )}
      <p className="eyebrow">{eyebrow}</p>
      <div className="mt-1 flex items-start justify-between gap-3">
        <h1 className="display">{title}</h1>
        {action}
      </div>
      {description && (
        <p className="mt-2 max-w-[32ch] text-sm leading-6 text-stone-500">
          {description}
        </p>
      )}
    </header>
  );
}
