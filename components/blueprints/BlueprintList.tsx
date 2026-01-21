"use client";

import Link from "next/link";

interface Blueprint {
  id: string;
  name: string;
  fields: unknown[];
  createdAt: string;
}

export default function BlueprintList({
  blueprints,
}: {
  blueprints: Blueprint[];
}) {
  if (blueprints.length === 0) {
    return (
      <div className="rounded-2xl border bg-white/80 backdrop-blur p-8 text-sm text-slate-500 shadow-sm">
        No blueprints created yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white/80 backdrop-blur shadow-xl">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Fields</th>
            <th className="px-5 py-4">Created</th>
            <th className="px-5 py-4 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {blueprints.map((bp) => (
            <tr
              key={bp.id}
              className="border-t hover:bg-emerald-50/40 transition-colors"
            >
              <td className="px-5 py-4 font-semibold text-slate-900">
                {bp.name}
              </td>

              <td className="px-5 py-4 text-slate-700">
                {bp.fields.length}
              </td>

              <td className="px-5 py-4 text-slate-500">
                {new Date(bp.createdAt).toLocaleDateString()}
              </td>

              <td className="px-5 py-4 text-right">
                <Link
                  href={`/blueprints/${bp.id}`}
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.05] transition-all"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
