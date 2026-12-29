import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Sparkles,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { StudyProgress } from "@/lib/progress";
import type { KnowledgeGraph, LrmCatalog, NavView, WikiArticle } from "@/types/lrm";

const FEATURED_GUIDES = [
  { slug: "whats-new-2023", label: "2023 Delta", tone: "amber" as const },
  { slug: "scheduling-regions", label: "Clause 4", tone: "default" as const },
  { slug: "oop-and-classes", label: "Clause 8", tone: "violet" as const },
  { slug: "assertions-sva", label: "Clause 16", tone: "emerald" as const },
  { slug: "constrained-random", label: "Clause 18", tone: "rose" as const },
  { slug: "functional-coverage", label: "Clause 19", tone: "emerald" as const },
];

export function StudyDashboard({
  catalog,
  articles,
  graph,
  progress,
  onOpenArticle,
  onNavigate,
}: {
  catalog: LrmCatalog;
  articles: Record<string, WikiArticle>;
  graph: KnowledgeGraph;
  progress: StudyProgress;
  onOpenArticle: (slug: string) => void;
  onNavigate: (view: NavView) => void;
}) {
  const totalArticles = Object.keys(articles).length;
  const completedCount = progress.completedSlugs.filter((s) => s in articles).length;
  const pct = totalArticles > 0 ? Math.round((completedCount / totalArticles) * 100) : 0;

  const essentialEntries = catalog.entries.filter((e) => e.importance === "Essential");
  const essentialDone = essentialEntries.filter((e) =>
    progress.completedSlugs.includes(e.id)
  ).length;

  const lastRead = articles[progress.lastReadSlug] ?? articles["whats-new-2023"];

  const stats = [
    { label: "LRM Clauses", value: String(catalog.clauseCount), hint: "Part One – Three" },
    { label: "Annexes", value: String(catalog.annexCount), hint: "A through Q" },
    { label: "Subsections", value: String(catalog.subsectionCount), hint: `${catalog.totalPages} pages` },
    { label: "Keywords", value: String(catalog.keywordCount), hint: "0 added in 2023" },
    { label: "Graph Nodes", value: String(graph.nodes.length), hint: `${graph.edges.length} edges` },
  ];

  // Build study track completion per category
  const tracks = Object.entries(catalog.categories).map(([key, label]) => {
    const items = catalog.entries.filter((e) => e.category === key);
    const done = items.filter((e) => progress.completedSlugs.includes(e.id)).length;
    return {
      key,
      label,
      total: items.length,
      done,
      pct: items.length ? Math.round((done / items.length) * 100) : 0,
      firstSlug: items[0]?.id ?? "clause-01",
    };
  });

  return (
    <div className="space-y-6">
      {/* Hero */}
      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-accent/40">
        <CardContent className="p-6 md:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">IEEE Std 1800™-2023</Badge>
                <Badge variant="emerald">Karpathy Wiki + Knowledge Graph</Badge>
                <Badge variant="amber">Verified vs 1800-2017</Badge>
              </div>
              <h1 className="font-mono text-2xl md:text-3xl font-bold tracking-tight">
                SystemVerilog LRM Study Studio
              </h1>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                Every clause, annex, subsection, and reserved keyword from your downloaded{" "}
                <span className="font-mono text-foreground">1800-2023.pdf</span> — distilled into
                linked study guides, an interactive knowledge graph, Clause 4 event-queue lab, and
                spaced-repetition recall.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button onClick={() => onOpenArticle(lastRead.slug)}>
                  <BookOpen className="h-4 w-4" />
                  Resume: {lastRead.clause ? `Clause ${lastRead.clause}` : lastRead.title.split(" ").slice(0, 3).join(" ")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" onClick={() => onNavigate("graph")}>
                  <Network className="h-4 w-4" />
                  Explore Knowledge Graph
                </Button>
                <Button variant="outline" onClick={() => onNavigate("event-queue")}>
                  <Zap className="h-4 w-4" />
                  Event Queue Lab
                </Button>
              </div>
            </div>

            <div className="w-full lg:w-72 rounded-xl border bg-card/90 p-4 space-y-3 shrink-0">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-medium text-muted-foreground uppercase tracking-wider">
                  Mastery Progress
                </span>
                <span className="font-mono font-bold text-primary">{pct}%</span>
              </div>
              <Progress value={pct} />
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="rounded-lg bg-muted/60 px-2.5 py-2">
                  <div className="font-mono font-bold text-base">
                    {completedCount}/{totalArticles}
                  </div>
                  <div className="text-muted-foreground">Wiki pages</div>
                </div>
                <div className="rounded-lg bg-muted/60 px-2.5 py-2">
                  <div className="font-mono font-bold text-base">
                    {essentialDone}/{essentialEntries.length}
                  </div>
                  <div className="text-muted-foreground">Essential</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="font-mono text-2xl font-bold tracking-tight">{s.value}</div>
              <div className="text-xs font-medium text-foreground mt-0.5">{s.label}</div>
              <div className="text-[11px] font-mono text-muted-foreground">{s.hint}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Featured Deep Dives */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            High-Yield Deep-Dive Guides
          </h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate("whats-new")}>
            All 2023 Changes <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {FEATURED_GUIDES.map((g) => {
            const art = articles[g.slug];
            if (!art) return null;
            const done = progress.completedSlugs.includes(g.slug);
            return (
              <Card
                key={g.slug}
                onClick={() => onOpenArticle(g.slug)}
                className="group cursor-pointer transition-all hover:border-primary/40 hover:shadow-md"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={g.tone}>{g.label}</Badge>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </div>
                  <CardTitle className="pt-1 text-[15px]">{art.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {art.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Study Tracks + Bookmarks */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="h-4 w-4 text-primary" />
              Study Tracks by LRM Layer
            </CardTitle>
            <CardDescription>
              Grouped across all {catalog.clauseCount} clauses and {catalog.annexCount} annexes.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2.5 sm:grid-cols-2">
            {tracks.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => onOpenArticle(t.firstSlug)}
                className="flex flex-col gap-2 rounded-lg border p-3 text-left transition-colors cursor-pointer hover:border-primary/40 hover:bg-muted/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium truncate">{t.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {t.done}/{t.total}
                  </span>
                </div>
                <Progress value={t.pct} className="h-1.5" />
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Bookmark className="h-4 w-4 text-primary" />
              Bookmarks & Quick Jump
            </CardTitle>
            <CardDescription>Your pinned notes and interactive labs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {progress.bookmarkedSlugs.length === 0 ? (
              <p className="text-xs text-muted-foreground py-3">
                Pin any clause or study guide from the reader to see it here.
              </p>
            ) : (
              progress.bookmarkedSlugs.slice(0, 5).map((slug) => {
                const art = articles[slug];
                if (!art) return null;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => onOpenArticle(slug)}
                    className="flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer hover:border-primary/40 hover:bg-muted/50"
                  >
                    <span className="truncate">{art.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 ml-2" />
                  </button>
                );
              })
            )}
            <div className="pt-2 border-t flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-mono">
                <Cpu className="h-3.5 w-3.5" />
                {Object.keys(progress.flashcardRatings).length} cards reviewed
              </span>
              <button
                type="button"
                onClick={() => onNavigate("recall")}
                className="font-medium text-primary hover:underline cursor-pointer"
              >
                Practice now
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
