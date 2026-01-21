"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "rounded-xl px-4 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const styles = {
    primary:
      "bg-gradient-to-r from-emerald-500 to-indigo-500 text-white shadow-md hover:shadow-lg hover:scale-[1.03] focus:ring-emerald-400",
    secondary:
      "border bg-white text-slate-700 hover:bg-slate-100 hover:scale-[1.02] focus:ring-slate-300",
    danger:
      "bg-red-600 text-white shadow-md hover:bg-red-700 hover:shadow-lg hover:scale-[1.03] focus:ring-red-400",
  };

  return (
    <button
      {...props}
      className={`${base} ${styles[variant]} ${className}`}
    />
  );
}
