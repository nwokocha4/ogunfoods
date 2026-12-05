import Link from "next/link";
import { Icon, type IconName } from "./icons";

// A friendly blank slate instead of a bare paragraph. Every empty state
// points to the next thing the customer can actually do.
export function EmptyState({
  icon = "bag",
  title,
  description,
  actionHref,
  actionLabel,
}: {
  icon?: IconName;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="surface mt-5 px-6 py-8 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-brand">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <p className="mt-4 text-base font-extrabold text-stone-900">{title}</p>
      <p className="mx-auto mt-1 max-w-[28ch] text-sm leading-6 text-stone-500">
        {description}
      </p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn-primary mt-5 w-full">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
