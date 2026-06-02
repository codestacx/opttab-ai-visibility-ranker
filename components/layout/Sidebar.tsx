import {
  BarChart3,
  Building2,
  FileText,
  GitCompare,
  Layers3,
  Sparkles,
  Users,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: BarChart3, active: true },
  { label: "Industries", icon: Layers3 },
  { label: "Companies", icon: Building2 },
  { label: "Personas", icon: Users },
  { label: "Compare", icon: GitCompare },
  { label: "Reports", icon: FileText },
];

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 border-r border-border-subtle bg-surface-secondary/95 px-4 py-5 lg:fixed lg:left-0 lg:top-0 lg:block">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-primary/40 bg-accent-primary/15 text-accent-primary">
          <Sparkles size={18} />
        </div>
        <div>
          <div className="text-sm font-semibold tracking-[0.18em] text-text-secondary">
            OPTTAB
          </div>
          <div className="text-xs text-text-tertiary">AI Visibility Index</div>
        </div>
      </div>

      <nav className="space-y-1">
        {navigation.map((item) => (
          <button
            key={item.label}
            className={[
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
              item.active
                ? "border border-accent-primary/30 bg-accent-primary/12 text-text-primary shadow-glow"
                : "border border-transparent text-text-secondary hover:border-border hover:bg-surface-tertiary hover:text-text-primary",
            ].join(" ")}
          >
            <item.icon size={17} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="absolute bottom-5 left-4 right-4 rounded-lg border border-border-subtle bg-surface-tertiary p-3">
        <div className="text-xs font-medium uppercase tracking-[0.16em] text-text-tertiary">
          Index scope
        </div>
        <div className="mt-2 text-sm font-semibold text-text-primary">
          Ecommerce
        </div>
        <div className="mt-1 text-xs leading-5 text-text-secondary">
          5 brands, 8 categories, 4 AI models, prompt-level evidence.
        </div>
      </div>
    </aside>
  );
}
