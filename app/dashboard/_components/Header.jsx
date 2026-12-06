"use client";

import Link from "next/link";
import { AudioLines } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";
import { ModeToggle } from "@/components/ModeToggle";

const routes = [
  ["/dashboard", "Practice"],
  ["/dashboard/question", "Question bank"],
  ["/dashboard/howit", "Guide"],
  ["/dashboard/upgrade", "Plans"],
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  function prefetchSection(href) {
    if (href !== pathname && (href === "/dashboard" || href === "/dashboard/question")) router.prefetch(href);
  }
  const activePath = pathname.startsWith("/dashboard/pyq/") ? "/dashboard/question"
    : pathname.startsWith("/dashboard/interview/") ? "/dashboard" : pathname;

  return (
    <header className="vh-appbar">
      <div className="vh-appbar-inner">
        <Link className="vh-wordmark" href="/dashboard"><span className="vh-icon"><AudioLines size={20} aria-hidden /></span> VocalHire <em>AI</em></Link>
        <nav aria-label="Workspace">
          {routes.map(([href, label]) => (
            <Link key={href} href={href} onMouseEnter={() => prefetchSection(href)} onFocus={() => prefetchSection(href)} data-tour={href === "/dashboard/question" ? "question-bank" : href === "/dashboard/howit" ? "practice-guide" : undefined} aria-current={activePath === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="vh-account"><ModeToggle /><UserButton /></div>
      </div>
    </header>
  );
}
