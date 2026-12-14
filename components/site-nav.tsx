"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-background/75 backdrop-blur-sm">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-[42rem] items-center justify-between gap-4 px-5 py-2.5 sm:px-6 sm:py-3">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:gap-x-8">
          {links.map(({ href, label }) => {
            const active = pathname === href ||
              (href === "/projects" && pathname.startsWith("/projects/"));

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  data-active={active || undefined}
                  className="site-link inline-block py-1"
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Moon aria-hidden="true" className="size-4 [.dark_&]:hidden" />
          <Sun aria-hidden="true" className="hidden size-4 [.dark_&]:block" />
        </button>
      </nav>
    </header>
  );
}
