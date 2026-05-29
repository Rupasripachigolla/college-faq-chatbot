// Lightweight TF-IDF + cosine similarity matcher (browser-side ML).
// Mirrors a scikit-learn TfidfVectorizer pipeline:
//   clean -> tokenize -> stopword removal -> term frequency -> IDF -> L2 norm -> cosine

import type { FAQ } from "@/data/faqs";

const STOPWORDS = new Set([
  "a","an","the","is","are","am","was","were","be","been","being","of","in","on",
  "at","to","for","by","with","and","or","but","if","then","else","do","does","did",
  "i","you","he","she","it","we","they","my","your","his","her","its","our","their",
  "this","that","these","those","what","which","who","whom","whose","how","when",
  "where","why","can","could","should","would","may","might","will","shall","have",
  "has","had","not","no","yes","me","us","them","there","here","about","into","from",
  "as","so","than","too","very","just","also","any","some","all","one","two"
]);

const clean = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

const tokenize = (s: string) =>
  clean(s).split(" ").filter(t => t && !STOPWORDS.has(t) && t.length > 1);

interface Vec { [term: string]: number }

const tf = (tokens: string[]): Vec => {
  const v: Vec = {};
  for (const t of tokens) v[t] = (v[t] || 0) + 1;
  return v;
};

const l2 = (v: Vec) => {
  let s = 0;
  for (const k in v) s += v[k] * v[k];
  return Math.sqrt(s) || 1;
};

const cosine = (a: Vec, b: Vec, na: number, nb: number) => {
  let dot = 0;
  for (const k in a) if (b[k]) dot += a[k] * b[k];
  return dot / (na * nb);
};

export interface FaqIndex {
  idf: Vec;
  vectors: { id: string; vec: Vec; norm: number }[];
  faqs: FAQ[];
}

export function buildIndex(faqs: FAQ[]): FaqIndex {
  const docs = faqs.map(f => tokenize(`${f.question} ${f.question} ${f.answer}`));
  const df: Vec = {};
  for (const tokens of docs) {
    for (const t of new Set(tokens)) df[t] = (df[t] || 0) + 1;
  }
  const N = faqs.length;
  const idf: Vec = {};
  for (const t in df) idf[t] = Math.log((N + 1) / (df[t] + 1)) + 1;

  const vectors = docs.map((tokens, i) => {
    const f = tf(tokens);
    const v: Vec = {};
    for (const t in f) v[t] = f[t] * (idf[t] || 0);
    return { id: faqs[i].id, vec: v, norm: l2(v) };
  });

  return { idf, vectors, faqs };
}

export interface MatchResult {
  faq: FAQ | null;
  confidence: number;
  alternatives: { faq: FAQ; confidence: number }[];
}

export function match(index: FaqIndex, query: string): MatchResult {
  const tokens = tokenize(query);
  if (tokens.length === 0) return { faq: null, confidence: 0, alternatives: [] };
  const f = tf(tokens);
  const qv: Vec = {};
  for (const t in f) qv[t] = f[t] * (index.idf[t] || 0);
  const qn = l2(qv);

  const scored = index.vectors
    .map(v => ({ id: v.id, score: cosine(qv, v.vec, qn, v.norm) }))
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  if (!top || top.score < 0.15) {
    return {
      faq: null,
      confidence: top?.score ?? 0,
      alternatives: scored.slice(0, 3)
        .filter(s => s.score > 0)
        .map(s => ({ faq: index.faqs.find(f => f.id === s.id)!, confidence: s.score })),
    };
  }

  const best = index.faqs.find(f => f.id === top.id)!;
  return {
    faq: best,
    confidence: Math.min(1, top.score),
    alternatives: scored.slice(1, 4)
      .filter(s => s.score > 0.1)
      .map(s => ({ faq: index.faqs.find(f => f.id === s.id)!, confidence: s.score })),
  };
}
