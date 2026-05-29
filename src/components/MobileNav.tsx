import { Link, useRouterState } from "@tanstack/react-router";
import { MessageSquare, LayoutDashboard, ShieldCheck } from "lucide-react";

const items = [
  { to: "/", label: "Chat", icon: MessageSquare },
  { to: "/analytics", label: "Stats", icon: LayoutDashboard },
  { to: "/admin", label: "Admin", icon: ShieldCheck },
];

export function MobileNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-sidebar border-t border-sidebar-border">
      <div className="grid grid-cols-3">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center justify-center py-3 text-xs gap-1 ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
