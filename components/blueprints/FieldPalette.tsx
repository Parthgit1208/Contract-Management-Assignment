"use client";

type FieldType = "text" | "date" | "signature" | "checkbox";

const FIELD_TYPES: {
  type: FieldType;
  label: string;
}[] = [
  { type: "text", label: "Text" },
  { type: "date", label: "Date" },
  { type: "signature", label: "Signature" },
  { type: "checkbox", label: "Checkbox" },
];

export default function FieldPalette({
  onAdd,
}: {
  onAdd: (type: FieldType) => void;
}) {
  return (
    <div className="rounded-2xl border bg-white/80 backdrop-blur p-4 shadow-xl">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Field Palette
      </h3>

      <div className="space-y-2">
        {FIELD_TYPES.map((f) => (
          <button
            key={f.type}
            onClick={() => onAdd(f.type)}
            className="group flex w-full items-center justify-between rounded-xl border bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:shadow-md hover:scale-[1.02] hover:bg-gradient-to-r hover:from-emerald-50 hover:to-indigo-50"
          >
            <span className="group-hover:text-slate-900">
              {f.label}
            </span>

            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 group-hover:bg-white">
              {f.type}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
