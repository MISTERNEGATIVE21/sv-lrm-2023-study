import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, Circle, Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CatalogEntry, LrmCatalog } from "@/types/lrm";

const IMPORTANCE_VARIANT: Record<CatalogEntry["importance"], "default" | "emerald" | "amber" | "secondary"> = {
  Essential: "default",
  Core: "emerald",
  Advanced: "amber",
  Reference: "secondary",
};

export function ClauseExplorer({
  catalog,
  completedSlugs,
  onToggleComplete,
  onOpenArticle,
}: {
  catalog: LrmCatalog;
  completedSlugs: string[];
  onToggleComplete: (slug: string) => void;
  onOpenArticle: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"all" | "clause" | "annex">("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.entries.filter((e) => {
      if (kindFilter !== "all" && e.kind !== kindFilter) return false;
      if (priorityFilter !== "All" && e.importance !== priorityFilter) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.number.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.categoryLabel.toLowerCase().includes(q) ||
        e.subsections.some(
          (s) => s.title.toLowerCase().includes(q) || s.number.toLowerCase().includes(q)
        )
      );
    });
  }, [catalog.entries, query, kindFilter, priorityFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-mono text-2xl font-bold tracking-tight">LRM Clause Explorer</h1>
          <p className="text-sm text-muted-foreground">
            Browse all {catalog.clauseCount} clauses, {catalog.annexCount} annexes, and{" "}
            {catalog.subsectionCount} subsections with exact printed page ranges.
          </p>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
          {catalog.entries.length}
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by clause number, title, subsection (e.g. 8.30, weak, clocking, covergroup)..."
            className="pl-9"
          />
        </div>
        <Tabs value={kindFilter} onValueChange={(v) => setKindFilter(v as typeof kindFilter)}>
          <TabsList>
            <TabsTrigger value="all">All ({catalog.entries.length})</TabsTrigger>
            <TabsTrigger value="clause">Clauses ({catalog.clauseCount})</TabsTrigger>
            <TabsTrigger value="annex">Annexes ({catalog.annexCount})</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex flex-wrap gap-1.5">
          {["All", "Essential", "Core", "Advanced", "Reference"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                priorityFilter === p
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        <Accordion type="multiple" className="divide-y">
          {filtered.map((entry) => {
            const done = completedSlugs.includes(entry.id);
            return (
              <AccordionItem key={entry.id} value={entry.id} className="px-4 sm:px-5">
                <AccordionTrigger className="hover:no-underline gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <span className="w-20 shrink-0 font-mono text-xs font-semibold text-primary">
                      {entry.kind === "clause" ? `Clause ${entry.number}` : entry.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {entry.title}
                        </span>
                        {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                      </div>
                      <div className="truncate text-xs text-muted-foreground font-normal">
                        {entry.summary}
                      </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2 shrink-0 pr-2">
                      <Badge variant={IMPORTANCE_VARIANT[entry.importance]}>
                        {entry.importance}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground w-24 text-right">
                        p. {entry.page}–{entry.endPage}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-1 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs">
                    <span className="text-muted-foreground">
                      <span className="font-medium text-foreground">{entry.part}</span> ·{" "}
                      {entry.pageCount} pages · {entry.subsections.length} subsections
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onToggleComplete(entry.id)}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            Completed
                          </>
                        ) : (
                          <>
                            <Circle className="h-3.5 w-3.5" />
                            Mark Done
                          </>
                        )}
                      </Button>
                      <Button size="sm" onClick={() => onOpenArticle(entry.id)}>
                        <BookOpen className="h-3.5 w-3.5" />
                        Open Guide
                      </Button>
                    </div>
                  </div>

                  {entry.subsections.length > 0 && (
                    <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                      {entry.subsections.map((sub) => (
                        <div
                          key={sub.number}
                          className="flex items-center justify-between gap-2 rounded-md border bg-card px-2.5 py-1.5 text-xs"
                        >
                          <div className="min-w-0 flex items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-primary shrink-0">
                              {sub.number}
                            </span>
                            <span className="truncate text-muted-foreground">{sub.title}</span>
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                            p.{sub.page}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-sm text-muted-foreground">
            No clauses or annexes match your filters.
          </div>
        )}
      </Card>
    </div>
  );
}
