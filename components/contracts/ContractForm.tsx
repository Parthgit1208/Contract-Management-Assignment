"use client";

import { useState } from "react";

type FieldType = "text" | "date" | "signature" | "checkbox";

interface BlueprintField {
  id: string;
  type: FieldType;
  label: string;
}

interface Blueprint {
  id: string;
  name: string;
  fields: BlueprintField[];
}

interface ContractFieldValue {
  fieldId: string;
  value: string | boolean;
}

export default function ContractForm({
  blueprints,
  onSave,
}: {
  blueprints: Blueprint[];
  onSave: (contract: {
    id: string;
    name: string;
    blueprintId: string;
    blueprintName: string;
    status: "CREATED";
    fieldValues: ContractFieldValue[];
    createdAt: string;
  }) => void;
}) {
  const [name, setName] = useState("");
  const [selectedBlueprintId, setSelectedBlueprintId] =
    useState("");
  const [fields, setFields] = useState<BlueprintField[]>(
    []
  );
  const [values, setValues] = useState<
    ContractFieldValue[]
  >([]);

  const handleBlueprintSelect = (id: string) => {
    const bp = blueprints.find((b) => b.id === id);
    if (!bp) return;

    setSelectedBlueprintId(id);
    setFields(bp.fields);
    setValues(
      bp.fields.map((f) => ({
        fieldId: f.id,
        value: f.type === "checkbox" ? false : "",
      }))
    );
  };

  const updateValue = (
    fieldId: string,
    value: string | boolean
  ) => {
    setValues((prev) =>
      prev.map((v) =>
        v.fieldId === fieldId ? { ...v, value } : v
      )
    );
  };

  const save = () => {
    if (!name.trim() || !selectedBlueprintId) return;

    const blueprint = blueprints.find(
      (b) => b.id === selectedBlueprintId
    );
    if (!blueprint) return;

    onSave({
      id: crypto.randomUUID(),
      name: name.trim(),
      blueprintId: blueprint.id,
      blueprintName: blueprint.name,
      status: "CREATED",
      fieldValues: values,
      createdAt: new Date().toISOString(),
    });

    setName("");
    setSelectedBlueprintId("");
    setFields([]);
    setValues([]);
  };

  return (
    <div className="rounded-2xl border bg-white/80 backdrop-blur p-6 shadow-xl">
      <h2 className="mb-5 text-base font-extrabold tracking-tight text-slate-900">
        Create Contract
      </h2>

      {/* Contract Name */}
      <div className="mb-5">
        <label className="mb-1 block text-xs font-semibold text-slate-600">
          Contract Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. NDA with Vendor"
          className="w-full rounded-xl border px-4 py-2.5 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        />
      </div>

      {/* Blueprint Select */}
      <div className="mb-6">
        <label className="mb-1 block text-xs font-semibold text-slate-600">
          Blueprint
        </label>
        <select
          value={selectedBlueprintId}
          onChange={(e) =>
            handleBlueprintSelect(e.target.value)
          }
          className="w-full rounded-xl border px-4 py-2.5 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        >
          <option value="">Select blueprint</option>
          {blueprints.map((bp) => (
            <option key={bp.id} value={bp.id}>
              {bp.name}
            </option>
          ))}
        </select>
      </div>

      {/* Dynamic Fields */}
      {fields.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            const fieldValue = values.find(
              (v) => v.fieldId === field.id
            )?.value;

            return (
              <div
                key={field.id}
                className="rounded-xl border bg-white p-4 shadow-sm"
              >
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  {field.label}
                </label>

                {field.type === "text" && (
                  <input
                    type="text"
                    value={fieldValue as string}
                    onChange={(e) =>
                      updateValue(
                        field.id,
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-2 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  />
                )}

                {field.type === "date" && (
                  <input
                    type="date"
                    value={fieldValue as string}
                    onChange={(e) =>
                      updateValue(
                        field.id,
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-2 text-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  />
                )}

                {field.type === "signature" && (
                  <input
                    type="text"
                    placeholder="Type name as signature"
                    value={fieldValue as string}
                    onChange={(e) =>
                      updateValue(
                        field.id,
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-2 text-sm italic transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  />
                )}

                {field.type === "checkbox" && (
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={Boolean(fieldValue)}
                      onChange={(e) =>
                        updateValue(
                          field.id,
                          e.target.checked
                        )
                      }
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span className="text-sm text-slate-600">
                      Yes
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={save}
          disabled={!name || !selectedBlueprintId}
          className="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.03] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Contract
        </button>
      </div>
    </div>
  );
}
