"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/blueprints", label: "Blueprints" },
    { href: "/contracts", label: "Contracts" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 text-sm font-extrabold text-white shadow-md">
            C
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Contract Platform
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-2 text-sm font-medium">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-indigo-500 text-white shadow-md"
                    : "text-slate-700 hover:bg-slate-100 hover:scale-[1.05]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
