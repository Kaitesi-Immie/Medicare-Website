"use client";

export function DeleteButton({ label, confirmText }: { label: string; confirmText: string }) {
  return (
    <button
      type="submit"
      className="text-sm font-medium text-red-700 underline underline-offset-4 hover:text-red-900"
      onClick={(e) => { if (!window.confirm(confirmText)) e.preventDefault(); }}
    >
      {label}
    </button>
  );
}
