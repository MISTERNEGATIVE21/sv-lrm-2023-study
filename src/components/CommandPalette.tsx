import { useEffect, useMemo, useState } from "react";
import { BookOpen, Code2, Hash, Network, Search, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { LrmCatalog, NavView, WikiArticle } from "@/types/lrm";

interface SearchHit {
  id: string;
  title: string;
  subtitle: string;
  kind: "Article" | "Clause" | "Keyword" | "2023 Delta";
  action: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  catalog,
  articles,
  onOpenArticle,
  onNavigate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  catalog: LrmCatalog;
  articles: Record<string, WikiArticle>;
  onOpenArticle: (slug: string) => void;
  onNavigate: (view: NavView) => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchHit[] = [];

    for (const d of catalog.deltas2023) {
      if (!q || d.title.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q) || d.clause.toLowerCase().includes(q)) {
        list.push({
          id: `delta-${d.id}`,
          title: d.title,
          subtitle: `2023 New · Clause ${d.clause}`,
          kind: "2023 Delta",
          action: () => {
            onNavigate("whats-new");
            onOpenChange(false);
          },
        });
      }
    }

    for (const art of Object.values(articles)) {
      if (
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        list.push({
          id: `art-${art.slug}`,
          title: art.title,
          subtitle: `${art.category}${art.pages ? ` · p. ${art.pages}` : ""}`,
          kind: art.clause ? "Clause" : "Article",
          action: () => {
            onOpenArticle(art.slug);
            onOpenChange(false);
          },
        });
      }
    }

    if (q.length >= 2) {
      for (const kw of catalog.keywords) {
        if (kw.keyword.includes(q)) {
          list.push({
            id: `kw-${kw.keyword}`,
            title: kw.keyword,
            subtitle: `Reserved keyword · ${kw.category}`,
            kind: "Keyword",
            action: () => {
              onNavigate("keywords");
              onOpenChange(false);
            },
          });
        }
      }
    }

    return list.slice(0, 18);
  }, [query, catalog, articles, onOpenArticle, onNavigate, onOpenChange]);

  const iconFor = (kind: SearchHit["kind"]) => {
    switch (kind) {
      case "2023 Delta":
        return <Sparkles className="h-4 w-4 text-amber-500" />;
      case "Keyword":
        return <Code2 className="h-4 w-4 text-emerald-500" />;
      case "Clause":
        return <Hash className="h-4 w-4 text-primary" />;
      default:
        return <BookOpen className="h-4 w-4 text-violet-500" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden">
        <DialogTitle className="sr-only">Search LRM 2023 Studio</DialogTitle>
        <DialogDescription className="sr-only">
          Search clauses, study guides, 2023 additions, and reserved keywords.
        </DialogDescription>
        <div className="flex items-center gap-2.5 border-b px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clauses, SVA, weak_reference, map(), keywords..."
            className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground mr-5">
            ESC
          </kbd>
        </div>
        <div className="max-h-[380px] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No matches for <span className="font-mono text-foreground">{query}</span>
            </div>
          ) : (
            hits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={h.action}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer hover:bg-muted"
              >
                {iconFor(h.kind)}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{h.title}</div>
                  <div className="truncate text-xs text-muted-foreground">{h.subtitle}</div>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  {h.kind}
                </Badge>
              </button>
            ))
          )}
        </div>
        <div className="flex items-center justify-between border-t bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground font-mono">
          <span className="flex items-center gap-1.5">
            <Network className="h-3.5 w-3.5" />
            Indexed: 68 wiki pages · 620 subsections · 248 keywords
          </span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
