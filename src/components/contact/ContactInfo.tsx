import { SITE } from "@/constants/site";

const ROWS = [
  { icon: "mail", label: "Email", value: SITE.email },
  { icon: "distance", label: "Location", value: SITE.location },
] as const;

export default function ContactInfo() {
  return (
    <ul className="space-y-4">
      {ROWS.map((row) => (
        <li key={row.label} className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined" aria-hidden>{row.icon}</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-[#9dabb9]">{row.label}</p>
            <p className="text-sm font-bold">{row.value}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
