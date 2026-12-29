import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { LrmCatalog } from "@/types/lrm";

export function KeywordRefView({ catalog }: { catalog: LrmCatalog }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [copiedKw, setCopiedKw] = useState<string | null>(null);

  const categories = useMemo(() => {
    const s = new Set(catalog.keywords.map((k) => k.category));
    return ["All", ...Array.from(s).sort()];
  }, [catalog.keywords]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.keywords.filter((k) => {
      if (category !== "All" && k.category !== category) return false;
      if (q && !k.keyword.includes(q) && !k.category.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [catalog.keywords, query, category]);

  const copyKeyword = (kw: string) => {
    navigator.clipboard.writeText(kw).catch(() => {});
    setCopiedKw(kw);
    setTimeout(() => setCopiedKw(null), 1000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="emerald" className="mb-1.5">
            Annex B · Table B.1
          </Badge>
          <h1 className="font-mono text-2xl font-bold tracking-tight">
            {catalog.keywordCount} Reserved Keywords
          </h1>
          <p className="text-sm text-muted-foreground">
            Exact normative keyword table extracted from IEEE Std 1800-2023. Click any keyword to
            copy.
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          Showing {filtered.length} / {catalog.keywordCount}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter keywords (e.g. always, cover, rand, virtual)..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filtered.map((item) => {
              const isCopied = copiedKw === item.keyword;
              return (
                <button
                  key={item.keyword}
                  type="button"
                  onClick={() => copyKeyword(item.keyword)}
                  title={item.category}
                  className="group flex items-center justify-between gap-1.5 rounded-md border bg-card px-2.5 py-2 text-left transition-colors cursor-pointer hover:border-primary/50 hover:bg-accent/50"
                >
                  <span className="font-mono text-xs font-medium truncate text-foreground">
                    {item.keyword}
                  </span>
                  {isCopied && <Check className="h-3 w-3 shrink-0 text-emerald-500" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
