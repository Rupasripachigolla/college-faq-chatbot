import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Send, Mic, MicOff, Search, Trash2, Sparkles, Languages, Bot, User as UserIcon } from "lucide-react";
import { loadFAQs, loadHistory, saveHistory, clearHistory, recordAnalytics, type ChatMessage } from "@/lib/store";
import { buildIndex, match } from "@/lib/nlp";
import { CATEGORIES } from "@/data/faqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chat — CollegeBot" },
      { name: "description", content: "Ask any college FAQ and get an instant NLP-matched answer." },
    ],
  }),
  component: ChatPage,
});

function ChatPage() {
  const [faqs, setFaqs] = useState(() => loadFAQs());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [lang, setLang] = useState<"en" | "te">("en");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<any>(null);

  useEffect(() => { setMessages(loadHistory()); }, []);
  useEffect(() => { saveHistory(messages); }, [messages]);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const index = useMemo(() => buildIndex(faqs), [faqs]);

  const send = (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text, ts: Date.now(), lang };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const r = match(index, text);
      let reply: string;
      let confidence = r.confidence;
      let cat: string | undefined;
      if (r.faq) {
        reply = lang === "te" && r.faq.answer_te ? r.faq.answer_te : r.faq.answer;
        cat = r.faq.category;
      } else {
        reply = lang === "te"
          ? "క్షమించండి, దీని కోసం సరిపోలే సమాధానం దొరకలేదు. దయచేసి admissions@abccollege.edu.in లో సంప్రదించండి."
          : "Sorry, I couldn't find a confident match. Please contact admissions@abccollege.edu.in or call +91 98765 43210.";
      }
      const botMsg: ChatMessage = {
        id: crypto.randomUUID(), role: "bot", text: reply,
        ts: Date.now(), confidence, category: cat, lang,
      };
      setMessages(m => [...m, botMsg]);
      recordAnalytics({ q: text, faqId: r.faq?.id ?? null, ts: Date.now(), confidence });
      setThinking(false);
    }, 350);
  };

  const toggleMic = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert("Voice input not supported in this browser."); return; }
    if (listening) { recRef.current?.stop(); setListening(false); return; }
    const rec = new SR();
    rec.lang = lang === "te" ? "te-IN" : "en-US";
    rec.interimResults = false;
    rec.onresult = (e: any) => { const t = e.results[0][0].transcript; setInput(t); setListening(false); send(t); };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
    recRef.current = rec;
    setListening(true);
  };

  const filtered = faqs.filter(f =>
    (category === "All" || f.category === category) &&
    (!search || f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase()))
  );

  const onClear = () => {
    if (confirm("Clear chat history?")) { clearHistory(); setMessages([]); }
  };

  // refresh faqs if changed in admin in another tab
  useEffect(() => {
    const onStorage = () => setFaqs(loadFAQs());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="h-screen flex flex-col md:flex-row">
      {/* FAQ browser */}
      <aside className="md:w-80 shrink-0 border-b md:border-b-0 md:border-r border-border bg-card/40 backdrop-blur p-4 flex flex-col gap-3 max-h-[40vh] md:max-h-none md:h-screen">
        <div>
          <h2 className="font-display text-lg">Browse FAQs</h2>
          <p className="text-xs text-muted-foreground">{faqs.length} questions indexed</p>
        </div>
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search FAQs…" className="pl-9 bg-background/60" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["All", ...CATEGORIES].map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
                category === c ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >{c}</button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2 pr-1">
          {filtered.slice(0, 50).map(f => (
            <button
              key={f.id}
              onClick={() => send(f.question)}
              className="w-full text-left p-3 rounded-lg bg-background/60 hover:bg-background border border-border/50 hover:border-primary/50 transition-all"
            >
              <Badge variant="outline" className="text-[10px] mb-1.5 border-primary/30 text-primary">{f.category}</Badge>
              <div className="text-sm leading-snug">{f.question}</div>
            </button>
          ))}
          {filtered.length === 0 && <div className="text-sm text-muted-foreground p-3">No matches.</div>}
        </div>
      </aside>

      {/* Chat */}
      <section className="flex-1 flex flex-col min-w-0 bg-gradient-surface">
        <header className="px-5 py-4 border-b border-border flex items-center justify-between gap-3 bg-card/60 backdrop-blur">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow shrink-0">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-lg truncate">CollegeBot</h1>
              <p className="text-xs text-muted-foreground">NLP-powered · TF-IDF + Cosine similarity</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(l => l === "en" ? "te" : "en")}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-border bg-background/60 hover:bg-background"
              title="Toggle language"
            >
              <Languages className="h-3.5 w-3.5" />
              {lang === "en" ? "EN" : "తెలుగు"}
            </button>
            <Button variant="ghost" size="icon" onClick={onClear} title="Clear chat">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 md:px-8 py-6 space-y-4">
          {messages.length === 0 && <Welcome onPick={send} lang={lang} />}
          {messages.map(m => <Bubble key={m.id} m={m} />)}
          {thinking && <TypingBubble />}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send(); }}
          className="border-t border-border bg-card/60 backdrop-blur p-3 md:p-4"
        >
          <div className="flex items-end gap-2 max-w-4xl mx-auto">
            <Button type="button" size="icon" variant={listening ? "default" : "secondary"} onClick={toggleMic} className={listening ? "bg-accent text-accent-foreground" : ""} title="Voice input">
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === "te" ? "మీ ప్రశ్న టైప్ చేయండి…" : "Ask anything — admissions, fees, hostel, placements…"}
              className="bg-background/80 h-11"
            />
            <Button type="submit" size="icon" className="bg-gradient-primary text-primary-foreground shadow-glow h-11 w-11">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Welcome({ onPick, lang }: { onPick: (q: string) => void; lang: "en" | "te" }) {
  const samples = lang === "te"
    ? ["B.Tech ఫీజు ఎంత?", "హాస్టల్ సౌకర్యం ఉందా?", "ప్రవేశం ఎప్పుడు ప్రారంభమవుతుంది?", "ప్లేస్‌మెంట్ రికార్డు ఏమిటి?"]
    : ["What is the B.Tech fee per year?", "How can I apply for admission?", "What is the placement record?", "What are the library timings?"];
  return (
    <div className="max-w-2xl mx-auto text-center pt-8 md:pt-16 animate-float-in">
      <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-5">
        <Sparkles className="h-7 w-7 text-primary-foreground" />
      </div>
      <h2 className="font-display text-3xl md:text-4xl mb-2">
        {lang === "te" ? "నమస్తే 👋" : "Hi, I'm "}<span className="text-gradient">{lang === "te" ? "" : "CollegeBot"}</span>
      </h2>
      <p className="text-muted-foreground mb-8">
        {lang === "te" ? "మీ కాలేజీ సంబంధిత ప్రశ్నలు అడగండి." : "Ask anything about admissions, fees, hostel, placements, library and more."}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
        {samples.map(s => (
          <button key={s} onClick={() => onPick(s)} className="p-3 rounded-xl bg-card/60 border border-border hover:border-primary/60 hover:bg-card transition-all text-sm">
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function Bubble({ m }: { m: ChatMessage }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex gap-3 animate-float-in ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shrink-0">
          <Bot className="h-4 w-4 text-primary-foreground" />
        </div>
      )}
      <div className={`max-w-[78%] md:max-w-[65%] rounded-2xl px-4 py-2.5 ${
        isUser
          ? "bg-primary text-primary-foreground rounded-br-sm"
          : "bg-card text-card-foreground border border-border rounded-bl-sm shadow-card"
      }`}>
        <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</div>
        {!isUser && m.confidence !== undefined && (
          <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
            {m.category && <Badge variant="outline" className="text-[10px] border-primary/30 text-primary py-0">{m.category}</Badge>}
            <span>confidence {(m.confidence * 100).toFixed(0)}%</span>
            <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden max-w-[80px]">
              <div className="h-full bg-gradient-primary" style={{ width: `${Math.max(8, m.confidence * 100)}%` }} />
            </div>
          </div>
        )}
      </div>
      {isUser && (
        <div className="h-8 w-8 rounded-lg bg-secondary grid place-items-center shrink-0">
          <UserIcon className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex gap-3">
      <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center"><Bot className="h-4 w-4 text-primary-foreground" /></div>
      <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-primary typing-dot" />
        <span className="h-2 w-2 rounded-full bg-primary typing-dot" style={{ animationDelay: "0.15s" }} />
        <span className="h-2 w-2 rounded-full bg-primary typing-dot" style={{ animationDelay: "0.3s" }} />
      </div>
    </div>
  );
}
