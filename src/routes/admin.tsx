import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { loadFAQs, saveFAQs, resetFAQs } from "@/lib/store";
import { CATEGORIES, type FAQ, type Category } from "@/data/faqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus, RotateCcw, Download } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — CollegeBot" }] }),
  component: AdminPage,
});

const emptyFAQ = (): FAQ => ({ id: crypto.randomUUID(), category: "Admissions", question: "", answer: "" });

function AdminPage() {
  const [faqs, setFaqs] = useState<FAQ[]>(() => loadFAQs());
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [filter, setFilter] = useState("");

  const persist = (next: FAQ[]) => { setFaqs(next); saveFAQs(next); };

  const save = (f: FAQ) => {
    if (!f.question.trim() || !f.answer.trim()) { alert("Question and answer required."); return; }
    const exists = faqs.some(x => x.id === f.id);
    persist(exists ? faqs.map(x => x.id === f.id ? f : x) : [f, ...faqs]);
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    persist(faqs.filter(x => x.id !== id));
  };

  const exportCSV = () => {
    const rows = [["id","category","question","answer"], ...faqs.map(f => [f.id, f.category, f.question, f.answer])];
    const csv = rows.map(r => r.map(c => `"${(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "college_faqs.csv";
    a.click();
  };

  const filtered = faqs.filter(f =>
    !filter || f.question.toLowerCase().includes(filter.toLowerCase()) || f.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="p-5 md:p-8 max-w-6xl mx-auto">
      <header className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl">Admin · FAQs</h1>
          <p className="text-muted-foreground text-sm mt-1">{faqs.length} FAQs · changes retrain the model instantly.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="secondary" onClick={exportCSV}><Download className="h-4 w-4 mr-1.5" />Export CSV</Button>
          <Button variant="secondary" onClick={() => { if (confirm("Reset to seed dataset?")) { resetFAQs(); setFaqs(loadFAQs()); } }}>
            <RotateCcw className="h-4 w-4 mr-1.5" />Reset
          </Button>
          <Button className="bg-gradient-primary text-primary-foreground shadow-glow" onClick={() => setEditing(emptyFAQ())}>
            <Plus className="h-4 w-4 mr-1.5" />Add FAQ
          </Button>
        </div>
      </header>

      <Input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Search FAQs…" className="mb-4 bg-card" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(f => (
          <div key={f.id} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-2 mb-2">
              <Badge variant="outline" className="border-primary/30 text-primary">{f.category}</Badge>
              <div className="flex gap-1">
                <Button size="icon" variant="ghost" onClick={() => setEditing(f)}><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => remove(f.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </div>
            <div className="font-medium text-sm mb-1">{f.question}</div>
            <div className="text-sm text-muted-foreground line-clamp-2">{f.answer}</div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm grid place-items-center p-4 animate-float-in" onClick={() => setEditing(null)}>
          <div className="bg-card border border-border rounded-2xl p-5 w-full max-w-lg shadow-glow" onClick={e => e.stopPropagation()}>
            <h3 className="font-display text-xl mb-4">{faqs.some(x => x.id === editing.id) ? "Edit" : "Add"} FAQ</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground">Category</label>
                <select
                  value={editing.category}
                  onChange={e => setEditing({ ...editing, category: e.target.value as Category })}
                  className="w-full mt-1 h-10 rounded-md bg-input border border-border px-3 text-sm"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Question</label>
                <Input value={editing.question} onChange={e => setEditing({ ...editing, question: e.target.value })} className="mt-1" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Answer</label>
                <Textarea value={editing.answer} onChange={e => setEditing({ ...editing, answer: e.target.value })} rows={4} className="mt-1" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
              <Button className="bg-gradient-primary text-primary-foreground" onClick={() => save(editing)}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
