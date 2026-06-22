import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative rounded-xl bg-card border border-border p-7 transition-all hover:border-[var(--navy)] hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)]">
      <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--navy)] text-white mb-5 group-hover:bg-[var(--safety)] group-hover:text-[oklch(0.15_0.04_260)] transition-colors">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-extrabold text-[var(--navy)] mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      <div className="absolute left-0 top-0 h-1 w-12 rounded-tl-xl bg-[var(--safety)] opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
