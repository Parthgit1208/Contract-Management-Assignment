"use client";

import { useState } from "react";
import FieldEditor from "./FieldEditor";
import FieldPalette from "./FieldPalette";

type FieldType = "text" | "date" | "signature" | "checkbox";

interface BlueprintField {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
}

export default function BlueprintForm({
  onSave,
}: {
  onSave: (bp: {
    name: string;
    fields: BlueprintField[];
  }) => void;
}) {
  const [name, setName] = useState("");
  const [fields, setFields] = useState<BlueprintField[]>([]);

  const addField = (type: FieldType) => {
    setFields((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type,
        label: `${type.toUpperCase()} Field`,
        position: { x: 0, y: prev.length * 50 },
      },
    ]);
  };

  const updateField = (
    id: string,
    patch: Partial<BlueprintField>
  ) => {
    setFields((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, ...patch } : f
      )
    );
  };

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  const saveBlueprint = () => {
    if (!name.trim() || fields.length === 0) return;

    onSave({
      name: name.trim(),
      fields,
    });

    setName("");
    setFields([]);
  };

  return (
    <div className="rounded-2xl border bg-white/80 backdrop-blur p-6 shadow-xl">
      <h2 className="mb-5 text-base font-extrabold tracking-tight text-slate-900">
        Create Blueprint
      </h2>

      <div className="mb-5">
        <label className="mb-1 block text-xs font-semibold text-slate-600">
          Blueprint Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. NDA Template"
          className="w-full rounded-xl border px-4 py-2.5 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <div className="md:col-span-1 rounded-xl border bg-slate-50 p-3">
          <FieldPalette onAdd={addField} />
        </div>

        <div className="md:col-span-3 rounded-xl border bg-white p-3 shadow-sm">
          <FieldEditor
            fields={fields}
            onUpdate={updateField}
            onRemove={removeField}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={saveBlueprint}
          disabled={!name || fields.length === 0}
          className="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.03] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Blueprint
        </button>
      </div>
    </div>
  );
}
