import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { loadAnalytics, loadFAQs, clearAnalytics } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { BarChart3, MessageCircle, Target, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — CollegeBot" }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const data = useMemo(() => loadAnalytics(), []);
  const faqs = useMemo(() => loadFAQs(), []);

  const total = data.length;
  const matched = data.filter(d => d.faqId).length;
  const avgConf = total ? data.reduce((s, d) => s + d.confidence, 0) / total : 0;
  const fallbackRate = total ? ((total - matched) / total) * 100 : 0;

  const counts = new Map<string, number>();
  for (const d of data) if (d.faqId) counts.set(d.faqId, (counts.get(d.faqId) || 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([id, n]) => ({ faq: faqs.find(f => f.id === id), n }))
    .filter(x => x.faq);
  const max = top[0]?.n || 1;

  const recent = [...data].reverse().slice(0, 10);

  return (
    <div className="p-5 md:p-8 max-w-6xl mx-auto">
      <header className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Most asked questions and chatbot performance.</p>
        </div>
        <Button variant="secondary" onClick={() => { if (confirm("Reset analytics?")) { clearAnalytics(); location.reload(); } }}>
          Reset
        </Button>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
        <Stat icon={MessageCircle} label="Total queries" value={total.toString()} />
        <Stat icon={Target} label="Matched" value={matched.toString()} />
        <Stat icon={BarChart3} label="Avg confidence" value={`${(avgConf * 100).toFixed(0)}%`} />
        <Stat icon={AlertTriangle} label="Fallback rate" value={`${fallbackRate.toFixed(0)}%`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Top asked questions">
          {top.length === 0 && <Empty msg="No queries yet — try chatting first." />}
          <ul className="space-y-3">
            {top.map(({ faq, n }) => (
              <li key={faq!.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="truncate pr-3">{faq!.question}</span>
                  <span className="text-muted-foreground tabular-nums">{n}</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-primary" style={{ width: `${(n / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Recent queries">
          {recent.length === 0 && <Empty msg="Nothing yet." />}
          <ul className="space-y-2 text-sm">
            {recent.map((r, i) => (
              <li key={i} className="flex items-start justify-between gap-3 border-b border-border/50 pb-2">
                <div className="min-w-0">
                  <div className="truncate">{r.q}</div>
                  <div className="text-xs text-muted-foreground">{new Date(r.ts).toLocaleString()}</div>
                </div>
                <span className={`text-xs shrink-0 px-2 py-0.5 rounded-full ${r.faqId ? "bg-primary/15 text-primary" : "bg-destructive/20 text-destructive"}`}>
                  {(r.confidence * 100).toFixed(0)}%
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-gradient-surface border border-border p-4 shadow-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="font-display text-2xl md:text-3xl">{value}</div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
      <h3 className="font-display text-lg mb-4">{title}</h3>
      {children}
    </div>
  );
}

function Empty({ msg }: { msg: string }) {
  return <div className="text-sm text-muted-foreground py-6 text-center">{msg}</div>;
}
