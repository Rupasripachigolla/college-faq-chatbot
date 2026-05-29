import { Link, useRouterState } from "@tanstack/react-router";
import { MessageSquare, LayoutDashboard, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  { to: "/", label: "Chat", icon: MessageSquare },
  { to: "/analytics", label: "Analytics", icon: LayoutDashboard },
  { to: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="px-5 py-6 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="font-display text-lg leading-tight">CollegeBot</div>
            <div className="text-xs text-muted-foreground">AI FAQ Assistant</div>
          </div>
        </Link>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 text-xs text-muted-foreground border-t border-sidebar-border">
        <div className="rounded-lg bg-sidebar-accent/50 p-3">
          <div className="font-medium text-sidebar-foreground mb-1">TF-IDF + Cosine</div>
          ML matching runs on-device with 100+ trained FAQs.
        </div>
      </div>
    </aside>
  );
}
