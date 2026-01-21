"use client";

import { SelectHTMLAttributes } from "react";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {}

export default function Select({
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 transition focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 disabled:bg-slate-100 disabled:text-slate-500 ${className}`}
    >
      {children}
    </select>
  );
}
