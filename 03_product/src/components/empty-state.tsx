import Link from "next/link";

type Props = {
  title: string;
  description: string;
  action?: { href: string; label: string };
};

export function EmptyState({ title, description, action }: Props) {
  return (
    <div className="rounded-lg border border-dashed border-ink-300 dark:border-ink-700 bg-white/50 dark:bg-ink-900/50 p-10 text-center">
      <h3 className="text-base font-semibold text-ink-900 dark:text-ink-50">
        {title}
      </h3>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400 max-w-md mx-auto">
        {description}
      </p>
      {action && (
        <Link
          href={action.href}
          className="mt-5 inline-block rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-4 py-2 text-sm font-medium hover:bg-brand dark:hover:bg-brand transition"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
