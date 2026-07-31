import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  children?: React.ReactNode;
}

export default function StatCard({
  label,
  value,
  unit,
  icon,
  accentColor,
  children,
}: StatCardProps) {
  return (
    <div className="card flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        {icon && (
          <span
            className={cn(
              "flex-shrink-0 rounded-lg p-1.5",
              accentColor || "bg-brand-100 text-brand-600"
            )}
          >
            {icon}
          </span>
        )}
        <span className="text-xs text-slate-500">{label}</span>
      </div>
      <div className="flex items-baseline gap-0.5">
        <span className="text-xl font-bold text-slate-900">{value}</span>
        {unit && <span className="text-xs text-slate-400">{unit}</span>}
      </div>
      {children}
    </div>
  );
}

export { StatCard };
