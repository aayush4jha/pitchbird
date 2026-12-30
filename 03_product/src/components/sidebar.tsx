"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Dashboard", icon: "⌁" },
  { href: "/campaigns/new", label: "New campaign", icon: "✦" },
  { href: "/settings", label: "Settings", icon: "⚙" },
];

export function Sidebar() {
  const path = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 flex flex-col">
      <div className="px-5 py-5 border-b border-ink-200 dark:border-ink-800">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="inline-block w-6 h-6 rounded-sm bg-brand group-hover:scale-110 transition" aria-hidden />
          <div>
            <div className="font-semibold tracking-tight text-ink-900 dark:text-ink-50 leading-none">
              Pitchbird
            </div>
            <div className="text-[10px] uppercase tracking-wider text-ink-400 dark:text-ink-600 mt-0.5">
              v0 · internal
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3">
        {NAV.map((item) => {
          const active =
            item.href === "/"
              ? path === "/"
              : path.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm mb-0.5 transition ${
                active
                  ? "bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900"
                  : "text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-900"
              }`}
            >
              <span className="text-xs opacity-60">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-ink-200 dark:border-ink-800">
        <a
          href="https://github.com/aayush4jha/pitchbird"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-ink-500 dark:text-ink-400 hover:text-brand flex items-center gap-1.5"
        >
          GitHub ↗
        </a>
      </div>
    </aside>
  );
}
