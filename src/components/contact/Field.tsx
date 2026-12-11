import type { ReactNode } from "react";

export const FIELD_CLASS =
  "w-full rounded-lg border-none bg-white/5 p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

type FieldProps = { id: string; label: string; children: ReactNode };

export default function Field({ id, label, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
        {label}
      </label>
      {children}
    </div>
  );
}
