"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { announcement, container, patientPages } from "@/lib/site";

export default function AnnouncementBar() {
  const pathname = usePathname();
  if (!announcement || patientPages.includes(pathname)) return null;
  const { text, shortText, href, action } = announcement;

  return (
    <div className="bg-tint-strong text-ink">
      <p className={`${container} flex h-10 items-center justify-center gap-3 text-sm`}>
        <span className="sm:hidden">{shortText}</span>
        <span className="hidden min-w-0 truncate sm:inline">{text}</span>
        <Link
          href={href}
          className="shrink-0 rounded-sm font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {action} →
        </Link>
      </p>
    </div>
  );
}
