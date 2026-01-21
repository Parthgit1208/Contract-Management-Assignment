"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/blueprints", label: "Blueprints" },
    { href: "/blueprints/create", label: "Create Blueprint" },
    { href: "/contracts", label: "Contracts" },
    { href: "/contracts/create", label: "Create Contract" },
  ];

  return (
    <aside className="hidden w-64 flex-shrink-0 border-r bg-white/80 backdrop-blur md:block">
      <div className="p-5">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Navigation
        </h2>

        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative block rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-indigo-500 text-white shadow-md"
                    : "text-slate-700 hover:bg-slate-100 hover:pl-5"
                }`}
              >
                {link.label}

                {isActive && (
                  <span className="absolute right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white/80" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
