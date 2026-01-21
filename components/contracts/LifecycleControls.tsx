"use client";

type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

const STATUS_FLOW: Record<ContractStatus, ContractStatus[]> = {
  CREATED: ["APPROVED", "REVOKED"],
  APPROVED: ["SENT"],
  SENT: ["SIGNED", "REVOKED"],
  SIGNED: ["LOCKED"],
  LOCKED: [],
  REVOKED: [],
};

export default function LifecycleControls({
  status,
  onChange,
}: {
  status: ContractStatus;
  onChange: (next: ContractStatus) => void;
}) {
  const nextStates = STATUS_FLOW[status];

  if (status === "REVOKED") {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        This contract has been revoked and cannot proceed further.
      </div>
    );
  }

  if (status === "LOCKED") {
    return (
      <div className="rounded-xl border bg-slate-100 p-4 text-sm text-slate-600">
        This contract is locked and finalized.
      </div>
    );
  }

  if (nextStates.length === 0) {
    return (
      <div className="rounded-xl border bg-slate-50 p-4 text-sm text-slate-600">
        No actions available.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {nextStates.map((state) => (
        <button
          key={state}
          onClick={() => onChange(state)}
          className="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:scale-[1.03]"
        >
          Mark as {state}
        </button>
      ))}
    </div>
  );
}
