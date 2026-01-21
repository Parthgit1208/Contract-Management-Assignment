"use client";

type FieldType = "text" | "date" | "signature" | "checkbox";

interface BlueprintField {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
}

export default function FieldEditor({
  fields,
  onUpdate,
  onRemove,
}: {
  fields: BlueprintField[];
  onUpdate: (id: string, patch: Partial<BlueprintField>) => void;
  onRemove: (id: string) => void;
}) {
  if (fields.length === 0) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-dashed bg-white/60 backdrop-blur p-8 text-sm text-slate-500">
        Add fields from the palette to build your blueprint.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="flex items-center gap-4 rounded-xl border bg-white/90 backdrop-blur p-4 shadow-sm transition hover:shadow-md hover:scale-[1.01]"
        >
          <div className="w-24 shrink-0 rounded-full bg-slate-100 px-3 py-1 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-600">
            {field.type}
          </div>

          <input
            type="text"
            value={field.label}
            onChange={(e) =>
              onUpdate(field.id, { label: e.target.value })
            }
            className="flex-1 rounded-xl border px-4 py-2 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
          />

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Y</span>
            <input
              type="number"
              value={field.position.y}
              onChange={(e) =>
                onUpdate(field.id, {
                  position: {
                    ...field.position,
                    y: Number(e.target.value),
                  },
                })
              }
              className="w-20 rounded-xl border px-3 py-2 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          <button
            onClick={() => onRemove(field.id)}
            className="rounded-full px-3 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
