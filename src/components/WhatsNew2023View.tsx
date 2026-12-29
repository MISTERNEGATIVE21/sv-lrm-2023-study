import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/CodeBlock";
import type { LrmCatalog } from "@/types/lrm";

export function WhatsNew2023View({
  catalog,
  onOpenArticle,
}: {
  catalog: LrmCatalog;
  onOpenArticle: (slug: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="amber">
              <Sparkles className="h-3 w-3 mr-1" />
              Verified PDF Diff
            </Badge>
            <Badge variant="emerald">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              0 New Reserved Keywords
            </Badge>
          </div>
          <h1 className="font-mono text-2xl font-bold tracking-tight">
            What&apos;s New: IEEE 1800-2017 → 1800-2023
          </h1>
          <p className="text-sm text-muted-foreground">
            Every feature diff and occurrence count verified directly against your downloaded{" "}
            <span className="font-mono text-foreground">1800-2017.pdf</span> and{" "}
            <span className="font-mono text-foreground">1800-2023.pdf</span>.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onOpenArticle("whats-new-2023")}>
          Read Full Guide <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="space-y-4">
        {catalog.deltas2023.map((d) => (
          <Card key={d.id}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      d.impact === "High"
                        ? "default"
                        : d.impact === "Medium"
                          ? "amber"
                          : "secondary"
                    }
                  >
                    {d.impact} Impact
                  </Badge>
                  <Badge variant="outline">Clause {d.clause}</Badge>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    PDF hits: {d.pdfHits2017} (2017) →{" "}
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {d.pdfHits2023} (2023)
                    </span>
                  </span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => onOpenArticle(d.wikiSlug)}>
                  Open {d.wikiSlug} <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
              <CardTitle className="text-lg pt-1">{d.title}</CardTitle>
              <CardDescription>{d.summary}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              <CodeBlock code={d.before} label="1800-2017 style" />
              <CodeBlock code={d.after} label="1800-2023 new" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
