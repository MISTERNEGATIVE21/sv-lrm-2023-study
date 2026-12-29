import { useEffect, useState } from "react";
import {
  BookOpen,
  Code2,
  Cpu,
  GraduationCap,
  LayoutDashboard,
  ListTree,
  Menu,
  Moon,
  Network,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CommandPalette } from "@/components/CommandPalette";
import { StudyDashboard } from "@/components/StudyDashboard";
import { ClauseExplorer } from "@/components/ClauseExplorer";
import { WikiReader } from "@/components/WikiReader";
import { KnowledgeGraphView } from "@/components/KnowledgeGraphView";
import { WhatsNew2023View } from "@/components/WhatsNew2023View";
import { EventQueueLab } from "@/components/EventQueueLab";
import { FlashcardsView } from "@/components/FlashcardsView";
import { KeywordRefView } from "@/components/KeywordRefView";
import { loadProgress, saveProgress, type StudyProgress } from "@/lib/progress";
import type { KnowledgeGraph, LrmCatalog, NavView, WikiArticle } from "@/types/lrm";

import rawCatalog from "@/data/generated/lrm-catalog.json";
import rawArticles from "@/data/generated/wiki-articles.json";
import rawGraph from "@/data/generated/knowledge-graph.json";

const catalog = rawCatalog as LrmCatalog;
const articles = rawArticles as Record<string, WikiArticle>;
const graph = rawGraph as KnowledgeGraph;

const NAV_ITEMS: { id: NavView; label: string; icon: typeof LayoutDashboard; badge?: string }[] = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "whats-new", label: "2017 → 2023", icon: Sparkles, badge: "NEW" },
  { id: "clauses", label: "LRM Explorer", icon: ListTree, badge: "58" },
  { id: "reader", label: "Study Reader", icon: BookOpen, badge: "68" },
  { id: "graph", label: "Knowledge Graph", icon: Network, badge: "101" },
  { id: "event-queue", label: "Event Queue Lab", icon: Zap },
  { id: "recall", label: "Flashcards & Quiz", icon: GraduationCap },
  { id: "keywords", label: "Keywords (Annex B)", icon: Code2, badge: "248" },
];

export default function App() {
  const [view, setView] = useState<NavView>("dashboard");
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [activeSlug, setActiveSlug] = useState<string>(() => progress.lastReadSlug || "whats-new-2023");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Sync dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", progress.darkMode);
    saveProgress(progress);
  }, [progress]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openArticle = (slug: string) => {
    const target = articles[slug] ? slug : "whats-new-2023";
    setActiveSlug(target);
    setView("reader");
    setMobileNavOpen(false);
    setProgress((p) => ({ ...p, lastReadSlug: target }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (next: NavView) => {
    setView(next);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleComplete = (slug: string) => {
    setProgress((p) => {
      const exists = p.completedSlugs.includes(slug);
      return {
        ...p,
        completedSlugs: exists
          ? p.completedSlugs.filter((s) => s !== slug)
          : [...p.completedSlugs, slug],
      };
    });
  };

  const toggleBookmark = (slug: string) => {
    setProgress((p) => {
      const exists = p.bookmarkedSlugs.includes(slug);
      return {
        ...p,
        bookmarkedSlugs: exists
          ? p.bookmarkedSlugs.filter((s) => s !== slug)
          : [...p.bookmarkedSlugs, slug],
      };
    });
  };

  const rateCard = (id: string, rating: "again" | "good" | "easy") => {
    setProgress((p) => ({
      ...p,
      flashcardRatings: { ...p.flashcardRatings, [id]: rating },
    }));
  };

  const saveQuizScore = (correct: number, total: number) => {
    setProgress((p) => {
      if (p.quizScore && p.quizScore.correct > correct) return p;
      return { ...p, quizScore: { correct, total } };
    });
  };

  const activeArticle = articles[activeSlug] ?? articles["whats-new-2023"];
  const completedCount = progress.completedSlugs.filter((s) => s in articles).length;
  const totalArticles = Object.keys(articles).length;

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2.5 px-4 border-b">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
          <Cpu className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-mono text-xs font-bold tracking-tight truncate">SV LRM 2023</div>
          <div className="font-mono text-[10px] text-muted-foreground truncate">IEEE Std 1800™</div>
        </div>
        <button
          type="button"
          className="lg:hidden rounded-md p-1 text-muted-foreground hover:bg-muted cursor-pointer"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <ScrollArea className="flex-1 px-2.5 py-3">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <Separator className="my-4" />

        <div className="px-2.5 space-y-2">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Study Guides
          </div>
          <div className="space-y-0.5">
            {[
              "whats-new-2023",
              "scheduling-regions",
              "data-types-guide",
              "oop-and-classes",
              "assertions-sva",
              "constrained-random",
              "functional-coverage",
              "interfaces-clocking",
            ].map((slug) => {
              const a = articles[slug];
              if (!a) return null;
              const isSelected = view === "reader" && activeSlug === slug;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => openArticle(slug)}
                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  }`}
                >
                  <span className="truncate">{a.slug}</span>
                  {progress.completedSlugs.includes(slug) && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollArea>

      <div className="border-t p-3 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>
          Progress: <strong className="text-foreground">{completedCount}/{totalArticles}</strong>
        </span>
        <span>p. 1–1354</span>
      </div>
    </div>
  );

  return (
    <TooltipProvider>
      <div className="min-h-screen flex bg-background text-foreground">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0 border-r bg-card sticky top-0 h-screen">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative z-10 w-64 max-w-[85vw] bg-card border-r h-full shadow-xl">
              {sidebarContent}
            </aside>
          </div>
        )}

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md md:px-6">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex h-9 flex-1 max-w-md items-center gap-2 rounded-md border bg-card px-3 text-xs text-muted-foreground transition-colors cursor-pointer hover:border-primary/40 hover:text-foreground"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="flex-1 text-left truncate">
                Search clauses, SVA, weak_reference, keywords...
              </span>
              <kbd className="hidden sm:inline-flex rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => navigate("graph")}
              >
                <Network className="h-3.5 w-3.5" />
                Graph
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setProgress((p) => ({ ...p, darkMode: !p.darkMode }))}
                aria-label={progress.darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {progress.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 mx-auto w-full max-w-[1280px] p-4 md:p-6 lg:p-7">
            {view === "dashboard" && (
              <StudyDashboard
                catalog={catalog}
                articles={articles}
                graph={graph}
                progress={progress}
                onOpenArticle={openArticle}
                onNavigate={navigate}
              />
            )}
            {view === "whats-new" && (
              <WhatsNew2023View catalog={catalog} onOpenArticle={openArticle} />
            )}
            {view === "clauses" && (
              <ClauseExplorer
                catalog={catalog}
                completedSlugs={progress.completedSlugs}
                onToggleComplete={toggleComplete}
                onOpenArticle={openArticle}
              />
            )}
            {view === "reader" && (
              <WikiReader
                article={activeArticle}
                articles={articles}
                completed={progress.completedSlugs.includes(activeArticle.slug)}
                bookmarked={progress.bookmarkedSlugs.includes(activeArticle.slug)}
                onToggleComplete={toggleComplete}
                onToggleBookmark={toggleBookmark}
                onOpenArticle={openArticle}
                onOpenGraph={() => navigate("graph")}
              />
            )}
            {view === "graph" && (
              <KnowledgeGraphView graph={graph} onOpenArticle={openArticle} />
            )}
            {view === "event-queue" && <EventQueueLab onOpenArticle={openArticle} />}
            {view === "recall" && (
              <FlashcardsView
                ratings={progress.flashcardRatings}
                quizScore={progress.quizScore}
                onRateCard={rateCard}
                onSaveQuizScore={saveQuizScore}
                onOpenArticle={openArticle}
              />
            )}
            {view === "keywords" && <KeywordRefView catalog={catalog} />}
          </main>
        </div>

        <CommandPalette
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          catalog={catalog}
          articles={articles}
          onOpenArticle={openArticle}
          onNavigate={navigate}
        />
      </div>
    </TooltipProvider>
  );
}
