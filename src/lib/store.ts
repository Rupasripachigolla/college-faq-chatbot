import { SEED_FAQS, type FAQ } from "@/data/faqs";

const FAQ_KEY = "college-faqs-v1";
const HIST_KEY = "college-chat-history-v1";
const ANALYTICS_KEY = "college-analytics-v1";

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  ts: number;
  confidence?: number;
  category?: string;
  lang?: "en" | "te";
}

export const loadFAQs = (): FAQ[] => {
  if (typeof window === "undefined") return SEED_FAQS;
  try {
    const raw = localStorage.getItem(FAQ_KEY);
    if (!raw) return SEED_FAQS;
    return JSON.parse(raw);
  } catch { return SEED_FAQS; }
};

export const saveFAQs = (faqs: FAQ[]) => {
  localStorage.setItem(FAQ_KEY, JSON.stringify(faqs));
};

export const resetFAQs = () => {
  localStorage.removeItem(FAQ_KEY);
};

export const loadHistory = (): ChatMessage[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); } catch { return []; }
};

export const saveHistory = (h: ChatMessage[]) => {
  localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(-200)));
};

export const clearHistory = () => localStorage.removeItem(HIST_KEY);

export interface AnalyticsEntry { q: string; faqId: string | null; ts: number; confidence: number }

export const loadAnalytics = (): AnalyticsEntry[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "[]"); } catch { return []; }
};

export const recordAnalytics = (e: AnalyticsEntry) => {
  const a = loadAnalytics();
  a.push(e);
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(a.slice(-1000)));
};

export const clearAnalytics = () => localStorage.removeItem(ANALYTICS_KEY);
