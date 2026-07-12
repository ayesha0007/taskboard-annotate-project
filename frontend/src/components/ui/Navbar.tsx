"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";

import { tokenStorage } from "@/lib/auth";

const LINKS = [
  { href: "/tasks", label: "Tasks" },
  { href: "/annotate", label: "Annotate" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    tokenStorage.clear();
    router.replace("/login");
  }

  return (
    <nav className="flex items-center justify-between border-b border-border px-6 py-4">
      <div className="flex items-center gap-6">
        <span className="font-display font-bold text-white">TaskBoard</span>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "text-sm transition-colors",
              pathname === link.href ? "text-accent" : "text-muted hover:text-white"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <button onClick={handleLogout} className="text-sm text-muted hover:text-danger transition-colors">
        Log out
      </button>
    </nav>
  );
}
