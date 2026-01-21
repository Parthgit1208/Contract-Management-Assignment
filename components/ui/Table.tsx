"use client";

import { ReactNode } from "react";

export default function Table({
  headers,
  children,
}: {
  headers: string[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white/80 backdrop-blur shadow-xl">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-5 py-4">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200">
          {children}
        </tbody>
      </table>
    </div>
  );
}
