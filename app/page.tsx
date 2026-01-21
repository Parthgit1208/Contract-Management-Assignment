"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getContracts } from "@/store/contractStore";

/* ---------------- TYPES ---------------- */

type Status =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

type FilterType = "ALL" | "ACTIVE" | "PENDING" | "SIGNED";

interface Contract {
  id: string;
  name: string;
  blueprintName: string;
  status: Status;
  createdAt: string;
}

const statusFlow: Status[] = [
  "CREATED",
  "APPROVED",
  "SENT",
  "SIGNED",
  "LOCKED",
];

/* ---------------- PAGE ---------------- */

export default function HomePage() {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setContracts(getContracts());
  }, []);

  const updateStorage = (updated: Contract[]) => {
    setContracts(updated);
    setContracts(updated); // intentionally untouched
    setOpenDropdown(null);
  };

  const changeStatus = (id: string, newStatus: Status) => {
    const updated = contracts.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    updateStorage(updated);
  };

  const filteredContracts = contracts.filter((c) => {
    if (filter === "ALL") return true;
    if (filter === "ACTIVE")
      return ["CREATED", "APPROVED", "SENT"].includes(c.status);
    if (filter === "PENDING")
      return ["CREATED", "APPROVED"].includes(c.status);
    if (filter === "SIGNED") return c.status === "SIGNED";
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50">
      {/* ---------------- HEADER ---------------- */}
      <div className="mx-auto max-w-6xl px-6 pt-6 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Contract Management Platform
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track and manage all contracts in one place
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/blueprints/create"
              className="rounded-2xl bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white shadow"
            >
              + New Blueprint
            </Link>

            <Link
              href="/contracts/create"
              className="rounded-2xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.03]"
            >
              + New Contract
            </Link>
          </div>
        </div>
      </div>

      {/* ---------------- MAIN ---------------- */}
      <main className="mx-auto max-w-6xl px-6 pb-12">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          {["ALL", "ACTIVE", "PENDING", "SIGNED"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as FilterType)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                filter === type
                  ? "bg-gradient-to-r from-emerald-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-white/80 backdrop-blur border text-slate-700 hover:bg-emerald-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border bg-white/80 backdrop-blur shadow-xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-slate-900 to-slate-800 text-white text-left">
                <th className="px-5 py-4 font-semibold">Contract</th>
                <th className="px-5 py-4 font-semibold">Blueprint</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Created</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredContracts.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-16 text-center text-slate-500 italic"
                  >
                    No contracts found
                  </td>
                </tr>
              )}

              {filteredContracts.map((c) => (
                <tr
                  key={c.id}
                  className="border-b last:border-none hover:bg-emerald-50/40 transition-colors"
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
                  <td className="px-5 py-4 flex gap-2 relative">
                    <Link
                      href={`/contracts/${c.id}`}
                      className="rounded-xl border px-4 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition"
                    >
                      View
                    </Link>

                    <div className="relative">
                      <button
                        disabled={c.status === "LOCKED"}
                        onClick={() =>
                          setOpenDropdown(openDropdown === c.id ? null : c.id)
                        }
                        className={`rounded-xl border px-4 py-1.5 text-xs font-semibold transition ${
                          c.status === "LOCKED"
                            ? "text-slate-400 cursor-not-allowed"
                            : "text-emerald-600 hover:bg-emerald-50"
                        }`}
                      >
                        Change Status
                      </button>

                      {openDropdown === c.id && c.status !== "LOCKED" && (
                        <ul className="absolute z-10 mt-2 w-44 rounded-xl border bg-white shadow-xl">
                          {statusFlow.map((s) => (
                            <li
                              key={s}
                              onClick={() => changeStatus(c.id, s)}
                              className={`px-4 py-2 text-sm cursor-pointer transition ${
                                s === c.status
                                  ? "font-semibold text-emerald-600 bg-emerald-50"
                                  : "text-slate-700 hover:bg-emerald-50"
                              }`}
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

/* ---------------- STATUS BADGE ---------------- */

function StatusBadge({ status }: { status: Status }) {
  const colorMap: Record<Status, string> = {
    CREATED: "bg-slate-200 text-slate-800",
    APPROVED: "bg-indigo-100 text-indigo-700",
    SENT: "bg-amber-100 text-amber-800",
    SIGNED: "bg-emerald-100 text-emerald-700",
    LOCKED: "bg-purple-100 text-purple-700",
    REVOKED: "bg-red-100 text-red-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${colorMap[status]}`}>
      {status}
    </span>
  );
}
