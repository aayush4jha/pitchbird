"use client";

import type { Contact, GeneratedEmail } from "@/lib/types";

function escapeCsv(v: string): string {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
  return v;
}

export function ExportCsvButton({
  campaignName,
  contacts,
  emails,
}: {
  campaignName: string;
  contacts: Contact[];
  emails: GeneratedEmail[];
}) {
  function download() {
    const byContact = new Map(emails.map((e) => [e.contactId, e]));
    const headers = [
      "First Name",
      "Last Name",
      "Title",
      "Email",
      "LinkedIn",
      "Company",
      "Domain",
      "City",
      "Stage",
      "Employees",
      "Industry",
      "Signal",
      "Subject",
      "Body",
      "Status",
    ];
    const rows = contacts.map((c) => {
      const e = byContact.get(c.id);
      return [
        c.firstName,
        c.lastName,
        c.title,
        c.email,
        c.linkedinUrl,
        c.company.name,
        c.company.domain,
        c.company.city,
        c.company.stage,
        String(c.company.employeeCount),
        c.company.industry,
        c.company.recentSignal,
        e?.subject ?? "",
        e?.body ?? "",
        e?.status ?? "",
      ]
        .map(escapeCsv)
        .join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pitchbird-${campaignName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={download}
      className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-2 text-xs hover:border-brand hover:text-brand transition"
    >
      Export CSV
    </button>
  );
}
