import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  secondary?: ReactNode;
  back?: { href: string; label: string };
};

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  secondary,
  back,
}: Props) {
  return (
    <div className="mb-8">
      {back && (
        <Link
          href={back.href}
          className="text-xs text-ink-500 dark:text-ink-400 hover:text-brand mb-3 inline-block"
        >
          ← {back.label}
        </Link>
      )}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="min-w-0">
          {eyebrow && (
            <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-1">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900 dark:text-ink-50">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-ink-500 dark:text-ink-400 max-w-2xl">
              {description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {secondary}
          {action && (
            <Link
              href={action.href}
              className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-4 py-2 text-sm font-medium hover:bg-brand dark:hover:bg-brand transition whitespace-nowrap"
            >
              {action.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
