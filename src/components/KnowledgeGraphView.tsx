import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Compass, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { GraphNode, KnowledgeGraph } from "@/types/lrm";

const NODE_COLORS: Record<GraphNode["type"], { fill: string; stroke: string; label: string }> = {
  topic: { fill: "#2563eb", stroke: "#1d4ed8", label: "Topic" },
  article: { fill: "#0f172a", stroke: "#475569", label: "Article" },
  entity: { fill: "#059669", stroke: "#047857", label: "Entity" },
  claim: { fill: "#d97706", stroke: "#b45309", label: "Claim" },
  source: { fill: "#7c3aed", stroke: "#6d28d9", label: "Source" },
};

function computeLayout(graph: KnowledgeGraph, activeTypes: Set<string>, activeLayer: string) {
  const nodes = graph.nodes.filter((n) => {
    if (!activeTypes.has(n.type)) return false;
    if (activeLayer !== "all" && n.layer !== activeLayer) return false;
    return true;
  });

  const cx = 560;
  const cy = 360;
  const pos = new Map<string, { x: number; y: number }>();

  const topics = nodes.filter((n) => n.type === "topic");
  const articles = nodes.filter((n) => n.type === "article");
  const entities = nodes.filter((n) => n.type === "entity");
  const claims = nodes.filter((n) => n.type === "claim");

  // Place topics on inner ring
  topics.forEach((n, i) => {
    const angle = (i / Math.max(topics.length, 1)) * Math.PI * 2 - Math.PI / 2;
    const r = topics.length === 1 ? 0 : 145;
    pos.set(n.id, { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
  });

  // Place articles around outer ring grouped by layer
  articles.forEach((n, i) => {
    const angle = (i / Math.max(articles.length, 1)) * Math.PI * 2 - Math.PI / 2;
    const ring = i % 2 === 0 ? 295 : 335;
    pos.set(n.id, { x: cx + Math.cos(angle) * ring, y: cy + Math.sin(angle) * ring });
  });

  // Place entities & claims on crisp mid ring
  const concepts = [...entities, ...claims];
  concepts.forEach((n, i) => {
    const angle = (i / Math.max(concepts.length, 1)) * Math.PI * 2;
    const r = 225;
    pos.set(n.id, { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
  });

  const idSet = new Set(nodes.map((n) => n.id));
  const edges = graph.edges.filter((e) => idSet.has(e.source) && idSet.has(e.target));

  return { nodes, edges, pos };
}

export function KnowledgeGraphView({
  graph,
  onOpenArticle,
}: {
  graph: KnowledgeGraph;
  onOpenArticle: (slug: string) => void;
}) {
  const [activeTypes, setActiveTypes] = useState<Set<string>>(
    () => new Set(["topic", "article", "entity", "claim"])
  );
  const [activeLayer, setActiveLayer] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>("article:whats-new-2023");
  const [zoom, setZoom] = useState<number>(1);
  const [tourIdx, setTourIdx] = useState<number | null>(null);

  const toggleType = (t: string) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(t)) {
        if (next.size > 1) next.delete(t);
      } else {
        next.add(t);
      }
      return next;
    });
  };

  const { nodes, edges, pos } = useMemo(
    () => computeLayout(graph, activeTypes, activeLayer),
    [graph, activeTypes, activeLayer]
  );

  const selectedNode = useMemo(
    () => graph.nodes.find((n) => n.id === selectedId) ?? nodes[0] ?? null,
    [graph.nodes, selectedId, nodes]
  );

  const neighbors = useMemo(() => {
    if (!selectedNode) return new Set<string>();
    const s = new Set<string>([selectedNode.id]);
    for (const e of graph.edges) {
      if (e.source === selectedNode.id) s.add(e.target);
      if (e.target === selectedNode.id) s.add(e.source);
    }
    return s;
  }, [graph.edges, selectedNode]);

  const currentTourStep = tourIdx !== null && graph.tour ? graph.tour[tourIdx] : null;
  const tourHighlightIds = new Set(currentTourStep?.nodeIds ?? []);

  const relatedEdges = useMemo(() => {
    if (!selectedNode) return [];
    return graph.edges
      .filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
      .slice(0, 12);
  }, [graph.edges, selectedNode]);

  const slugFromNode = (n: GraphNode): string | null => {
    if (n.type !== "article") return null;
    if (n.filePath) {
      const name = n.filePath.split("/").pop() ?? "";
      return name.replace(/\.md$/, "");
    }
    return n.id.replace(/^article:(clauses\/|annexes\/)?/, "");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="default">/understand-knowledge</Badge>
            <Badge variant="secondary">
              {graph.nodes.length} nodes · {graph.edges.length} edges · {graph.layers?.length ?? 0} layers
            </Badge>
          </div>
          <h1 className="font-mono text-2xl font-bold tracking-tight">
            Interactive LRM Knowledge Graph
          </h1>
          <p className="text-sm text-muted-foreground">
            Powered directly by <span className="font-mono">.ua/knowledge-graph.json</span>. Click
            any node to trace cross-references or launch the guided tour.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={tourIdx !== null ? "default" : "outline"}
            size="sm"
            onClick={() => {
              if (tourIdx === null && graph.tour?.length) {
                setTourIdx(0);
                setActiveLayer("all");
                if (graph.tour[0].nodeIds[0]) setSelectedId(graph.tour[0].nodeIds[0]);
              } else {
                setTourIdx(null);
              }
            }}
          >
            <Compass className="h-3.5 w-3.5" />
            {tourIdx !== null ? "Exit Tour" : `Start ${graph.tour?.length ?? 0}-Step Tour`}
          </Button>
          <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.max(0.65, z - 0.15))} aria-label="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))} aria-label="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => { setZoom(1); setActiveLayer("all"); }} aria-label="Reset view">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(["topic", "article", "entity", "claim"] as const).map((t) => {
          const active = activeTypes.has(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggleType(t)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                active ? "bg-card border-primary/50 text-foreground" : "bg-muted/40 text-muted-foreground opacity-60"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: NODE_COLORS[t].fill }}
              />
              {NODE_COLORS[t].label}
            </button>
          );
        })}
        <select
          value={activeLayer}
          onChange={(e) => setActiveLayer(e.target.value)}
          className="ml-auto h-8 rounded-md border bg-card px-2.5 font-mono text-[11px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Filter by layer"
        >
          <option value="all">All Layers ({graph.layers?.length ?? 0})</option>
          {(graph.layers ?? []).map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tour Banner */}
      {currentTourStep && graph.tour && (
        <Card className="border-primary/40 bg-accent/40">
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Guided Tour · Step {tourIdx! + 1} of {graph.tour.length}
              </div>
              <div className="font-mono text-sm font-bold">{currentTourStep.title}</div>
              <div className="text-xs text-muted-foreground">{currentTourStep.description}</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                disabled={tourIdx === 0}
                onClick={() => {
                  const next = Math.max(0, tourIdx! - 1);
                  setTourIdx(next);
                  const nid = graph.tour?.[next]?.nodeIds[0];
                  if (nid) setSelectedId(nid);
                }}
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </Button>
              <Button
                size="sm"
                disabled={tourIdx === graph.tour.length - 1}
                onClick={() => {
                  const next = Math.min(graph.tour!.length - 1, tourIdx! + 1);
                  setTourIdx(next);
                  const nid = graph.tour?.[next]?.nodeIds[0];
                  if (nid) setSelectedId(nid);
                }}
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Canvas + Inspector */}
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="overflow-hidden">
          <div className="h-[520px] w-full overflow-hidden bg-slate-50/70 dark:bg-slate-950/60 flex items-center justify-center">
            <svg
              viewBox="0 0 1120 720"
              className="h-full w-full transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            >
              {/* Edges */}
              <g>
                {edges.map((e, idx) => {
                  const p1 = pos.get(e.source);
                  const p2 = pos.get(e.target);
                  if (!p1 || !p2) return null;
                  const active =
                    selectedNode && (e.source === selectedNode.id || e.target === selectedNode.id);
                  return (
                    <line
                      key={idx}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={active ? "#2563eb" : "#94a3b8"}
                      strokeOpacity={active ? 0.85 : 0.18}
                      strokeWidth={active ? 1.8 : 0.8}
                    />
                  );
                })}
              </g>

              {/* Nodes */}
              <g>
                {nodes.map((n) => {
                  const p = pos.get(n.id);
                  if (!p) return null;
                  const isSelected = selectedNode?.id === n.id;
                  const isNeighbor = neighbors.has(n.id);
                  const isTour = tourHighlightIds.has(n.id);
                  const r = n.type === "topic" ? 13 : n.type === "entity" ? 9 : n.type === "claim" ? 8 : 6.5;
                  const c = NODE_COLORS[n.type];
                  const dimmed =
                    (tourIdx !== null && !isTour) ||
                    (tourIdx === null && selectedNode && !isNeighbor);
                  return (
                    <g
                      key={n.id}
                      transform={`translate(${p.x}, ${p.y})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(n.id)}
                      style={{ opacity: dimmed ? 0.25 : 1, transition: "opacity 180ms ease" }}
                    >
                      {(isSelected || isTour) && (
                        <circle r={r + 6} fill="none" stroke="#2563eb" strokeWidth={2} strokeOpacity={0.6} />
                      )}
                      <circle
                        r={r}
                        fill={c.fill}
                        stroke={isSelected ? "#ffffff" : c.stroke}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      {(n.type === "topic" || isSelected || isTour || n.type === "entity") && (
                        <text
                          y={r + 12}
                          textAnchor="middle"
                          fontSize={n.type === "topic" ? 9.5 : 8.5}
                          fontFamily="JetBrains Mono, monospace"
                          className="fill-slate-700 dark:fill-slate-200 pointer-events-none select-none"
                        >
                          {n.name.length > 22 ? `${n.name.slice(0, 20)}…` : n.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </Card>

        {/* Inspector */}
        <Card className="h-fit">
          {selectedNode ? (
            <>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: NODE_COLORS[selectedNode.type].fill }}
                  />
                  <Badge variant="outline">{NODE_COLORS[selectedNode.type].label}</Badge>
                  <Badge variant="secondary">{selectedNode.complexity}</Badge>
                </div>
                <CardTitle className="text-base pt-1">{selectedNode.name}</CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {selectedNode.summary}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedNode.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selectedNode.tags.slice(0, 6).map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px]">
                        #{t}
                      </Badge>
                    ))}
                  </div>
                )}

                {selectedNode.type === "article" && (
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      const sl = slugFromNode(selectedNode);
                      if (sl) onOpenArticle(sl);
                    }}
                  >
                    Open in Study Reader <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                )}

                <div className="space-y-1.5 border-t pt-3">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Connected Nodes ({relatedEdges.length})
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-1">
                    {relatedEdges.map((e, i) => {
                      const otherId = e.source === selectedNode.id ? e.target : e.source;
                      const other = graph.nodes.find((n) => n.id === otherId);
                      if (!other) return null;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedId(other.id)}
                          className="flex w-full items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer hover:border-primary/40 hover:bg-muted/50"
                        >
                          <span className="truncate font-medium">{other.name}</span>
                          <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                            {e.type}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="p-6 text-xs text-muted-foreground">
              Select a node on the canvas to inspect its summary and edges.
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
