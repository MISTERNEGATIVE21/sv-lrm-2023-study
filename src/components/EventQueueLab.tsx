import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Terminal, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/CodeBlock";
import { EVENT_QUEUE_SCENARIOS } from "@/data/study-content";

const REGIONS = [
  { name: "Preponed", group: "readonly" as const },
  { name: "Active", group: "design" as const },
  { name: "Inactive", group: "design" as const },
  { name: "NBA", group: "design" as const },
  { name: "Observed", group: "assertion" as const },
  { name: "Reactive", group: "testbench" as const },
  { name: "Re-Inactive", group: "testbench" as const },
  { name: "Re-NBA", group: "testbench" as const },
  { name: "Postponed", group: "readonly" as const },
];

const GROUP_STYLE = {
  design: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  assertion: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  testbench: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  readonly: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

export function EventQueueLab({ onOpenArticle }: { onOpenArticle: (slug: string) => void }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const scenario = EVENT_QUEUE_SCENARIOS[scenarioIdx];
  const step = scenario.steps[stepIdx];
  const consoleLines = scenario.steps
    .slice(0, stepIdx + 1)
    .map((s) => s.output)
    .filter((o): o is string => Boolean(o));

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="default">
              <Zap className="h-3 w-3 mr-1" />
              Interactive Lab
            </Badge>
            <Badge variant="outline">Clause {scenario.clause}</Badge>
          </div>
          <h1 className="font-mono text-2xl font-bold tracking-tight">
            Stratified Event Queue Simulator
          </h1>
          <p className="text-sm text-muted-foreground">
            Step through a single simulation time slot and watch how SystemVerilog separates RTL,
            assertions, and testbench regions.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onOpenArticle("scheduling-regions")}>
          Read Clause 4 Guide
        </Button>
      </div>

      {/* Scenario switcher */}
      <div className="flex flex-wrap gap-2">
        {EVENT_QUEUE_SCENARIOS.map((sc, i) => (
          <Button
            key={sc.id}
            variant={i === scenarioIdx ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setScenarioIdx(i);
              setStepIdx(0);
            }}
          >
            {sc.title}
          </Button>
        ))}
      </div>

      {/* Region strip */}
      <Card>
        <CardContent className="p-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-[740px]">
            {REGIONS.map((r) => {
              const active = step.region === r.name;
              return (
                <div
                  key={r.name}
                  className={`flex-1 rounded-lg border px-2.5 py-2 text-center font-mono text-[11px] font-semibold transition-all ${
                    active
                      ? "scale-[1.04] border-primary bg-primary text-primary-foreground shadow-md"
                      : `${GROUP_STYLE[r.group]} opacity-60`
                  }`}
                >
                  {r.name}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{scenario.title}</CardTitle>
            <CardDescription>{scenario.subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <CodeBlock code={scenario.code} label="SystemVerilog snippet" />
            <div className="flex items-center justify-between pt-1">
              <span className="font-mono text-xs text-muted-foreground">
                Step {stepIdx + 1} / {scenario.steps.length}
              </span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setStepIdx(0)} aria-label="Reset">
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </Button>
                <Button
                  size="sm"
                  disabled={stepIdx === scenario.steps.length - 1}
                  onClick={() => setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1))}
                >
                  Next Step <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-primary/30">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Badge variant="default">{step.region} Region</Badge>
                <Badge variant="outline" className="uppercase">
                  {step.group}
                </Badge>
              </div>
              <CardTitle className="text-base pt-1">What Happens Now</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{step.action}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(step.vars).map(([k, v]) => (
                  <div key={k} className="rounded-lg border bg-muted/50 px-3 py-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {k}
                    </div>
                    <div className="font-mono text-sm font-bold text-foreground mt-0.5 truncate">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-950 text-slate-100 border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
                <Terminal className="h-3.5 w-3.5" />
                Simulation Output Log
              </CardTitle>
            </CardHeader>
            <CardContent className="font-mono text-xs space-y-1 min-h-[76px]">
              {consoleLines.length === 0 ? (
                <div className="text-slate-500 italic">No output emitted yet in this time slot.</div>
              ) : (
                consoleLines.map((ln, idx) => (
                  <div key={idx} className="text-emerald-300">
                    &gt; {ln}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
