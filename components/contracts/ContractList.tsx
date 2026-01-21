"use client";

import Link from "next/link";
import StatusBadge from "./StatusBadge";

type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

interface Contract {
  id: string;
  name: string;
  blueprintName: string;
  status: ContractStatus;
  createdAt: string;
}

export default function ContractList({
  contracts,
}: {
  contracts: Contract[];
}) {
  if (contracts.length === 0) {
    return (
      <div className="rounded-2xl border bg-white/80 backdrop-blur p-8 text-sm text-slate-500 shadow-sm">
        No contracts created yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white/80 backdrop-blur shadow-xl">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Blueprint</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Created</th>
            <th className="px-5 py-4 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {contracts.map((c) => (
            <tr
              key={c.id}
              className="border-t hover:bg-emerald-50/40 transition-colors"
            >
              <td className="px-5 py-4 font-semibold text-slate-900">
                {c.name}
              </td>

              <td className="px-5 py-4 text-slate-700">
                {c.blueprintName}
              </td>

              <td className="px-5 py-4">
                <StatusBadge status={c.status} />
              </td>

              <td className="px-5 py-4 text-slate-500">
                {new Date(c.createdAt).toLocaleDateString()}
              </td>

              <td className="px-5 py-4 text-right">
                <Link
                  href={`/contracts/${c.id}`}
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md transition-all hover:shadow-lg hover:scale-[1.05]"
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
