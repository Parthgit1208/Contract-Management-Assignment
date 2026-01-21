"use client";

type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

export default function StatusBadge({
  status,
}: {
  status: ContractStatus;
}) {
  const styles: Record<ContractStatus, string> = {
    CREATED: "bg-slate-200 text-slate-800",
    APPROVED: "bg-indigo-100 text-indigo-700",
    SENT: "bg-amber-100 text-amber-800",
    SIGNED: "bg-emerald-100 text-emerald-700",
    LOCKED: "bg-purple-100 text-purple-700",
    REVOKED: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}
