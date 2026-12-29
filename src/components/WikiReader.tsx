import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Circle, FileText, Link2, Network } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/CodeBlock";
import type { WikiArticle } from "@/types/lrm";

function renderInline(text: string, onOpenArticle: (slug: string) => void): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\[\[[^\]]+\]\]|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    const tok = match[0];
    if (tok.startsWith("[[") && tok.endsWith("]]")) {
      const slug = tok.slice(2, -2).trim();
      parts.push(
        <button
          key={key++}
          type="button"
          onClick={() => onOpenArticle(slug)}
          className="inline-flex items-center gap-0.5 rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[12px] font-medium text-primary transition-colors cursor-pointer hover:bg-primary/20"
        >
          {slug}
        </button>
      );
    } else if (tok.startsWith("`") && tok.endsWith("`")) {
      parts.push(
        <code
          key={key++}
          className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12.5px] text-foreground"
        >
          {tok.slice(1, -1)}
        </code>
      );
    } else if (tok.startsWith("**") && tok.endsWith("**")) {
      parts.push(
        <strong key={key++} className="font-semibold text-foreground">
          {tok.slice(2, -2)}
        </strong>
      );
    } else if (tok.startsWith("*") && tok.endsWith("*")) {
      parts.push(
        <em key={key++} className="italic">
          {tok.slice(1, -1)}
        </em>
      );
    }
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function MarkdownBody({
  content,
  onOpenArticle,
}: {
  content: string;
  onOpenArticle: (slug: string) => void;
}) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip duplicate H1 (rendered in header)
    if (line.startsWith("# ") && i < 3) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim() || "systemverilog";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // closing ```
      blocks.push(<CodeBlock key={k++} code={codeLines.join("\n")} language={lang} className="my-4" />);
      continue;
    }

    // Headings
    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={k++} className="mt-7 mb-2.5 font-mono text-lg font-bold tracking-tight border-b pb-1.5">
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={k++} className="mt-5 mb-2 font-mono text-[15px] font-semibold text-foreground">
          {renderInline(line.slice(4), onOpenArticle)}
        </h3>
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={k++}
          className="my-4 rounded-r-lg border-l-4 border-primary bg-accent/50 px-4 py-2.5 text-sm text-foreground"
        >
          {renderInline(quoteLines.join(" "), onOpenArticle)}
        </blockquote>
      );
      continue;
    }

    // Markdown table
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (r: string) =>
          r
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim());
        const headers = parseRow(tableLines[0]);
        const rows = tableLines
          .slice(2)
          .map(parseRow);
        blocks.push(
          <div key={k++} className="my-4 overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/70 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  {headers.map((h, hi) => (
                    <th key={hi} className="px-3 py-2 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((row, ri) => (
                  <tr key={ri} className="hover:bg-muted/30">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top text-muted-foreground">
                        {renderInline(cell, onOpenArticle)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Bullet / checklist
    if (line.match(/^[-*]\s+/) || line.match(/^\d+\.\s+/)) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].match(/^[-*]\s+/) || lines[i].match(/^\d+\.\s+/))
      ) {
        items.push(lines[i].replace(/^([-*]|\d+\.)\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={k++} className="my-3 space-y-1.5 pl-4 list-disc marker:text-primary/70 text-sm leading-relaxed text-muted-foreground">
          {items.map((item, ii) => {
            const isCheck = item.startsWith("[ ] ");
            return (
              <li key={ii} className={isCheck ? "list-none -ml-4 flex items-start gap-2" : ""}>
                {isCheck && <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded border border-input bg-card" />}
                <span>{renderInline(isCheck ? item.slice(4) : item, onOpenArticle)}</span>
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("> ") &&
      !lines[i].startsWith("|") &&
      !lines[i].match(/^[-*]\s+/) &&
      !lines[i].match(/^\d+\.\s+/)
    ) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={k++} className="my-3 text-[14.5px] leading-relaxed text-muted-foreground">
        {renderInline(para.join(" "), onOpenArticle)}
      </p>
    );
  }

  return <div>{blocks}</div>;
}

export function WikiReader({
  article,
  articles,
  completed,
  bookmarked,
  onToggleComplete,
  onToggleBookmark,
  onOpenArticle,
  onOpenGraph,
}: {
  article: WikiArticle;
  articles: Record<string, WikiArticle>;
  completed: boolean;
  bookmarked: boolean;
  onToggleComplete: (slug: string) => void;
  onToggleBookmark: (slug: string) => void;
  onOpenArticle: (slug: string) => void;
  onOpenGraph: () => void;
}) {
  const allSlugs = Object.keys(articles);
  const idx = allSlugs.indexOf(article.slug);
  const prevSlug = idx > 0 ? allSlugs[idx - 1] : null;
  const nextSlug = idx >= 0 && idx < allSlugs.length - 1 ? allSlugs[idx + 1] : null;

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
      <Card>
        <CardHeader className="border-b space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">{article.category}</Badge>
              {article.pages && <Badge variant="secondary">LRM p. {article.pages}</Badge>}
              <Badge variant="outline">{article.complexity}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleBookmark(article.slug)}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${bookmarked ? "fill-primary text-primary" : ""}`}
                />
                {bookmarked ? "Saved" : "Bookmark"}
              </Button>
              <Button
                variant={completed ? "secondary" : "default"}
                size="sm"
                onClick={() => onToggleComplete(article.slug)}
              >
                {completed ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="h-3.5 w-3.5" />
                    Mark Complete
                  </>
                )}
              </Button>
            </div>
          </div>
          <CardTitle className="text-xl md:text-2xl font-bold">{article.title}</CardTitle>
        </CardHeader>

        <CardContent className="pt-5">
          <MarkdownBody content={article.content} onOpenArticle={onOpenArticle} />

          <div className="mt-8 flex items-center justify-between gap-3 border-t pt-4">
            {prevSlug ? (
              <Button variant="outline" size="sm" onClick={() => onOpenArticle(prevSlug)}>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="max-w-[160px] truncate">{articles[prevSlug].slug}</span>
              </Button>
            ) : (
              <div />
            )}
            {nextSlug ? (
              <Button variant="outline" size="sm" onClick={() => onOpenArticle(nextSlug)}>
                <span className="max-w-[160px] truncate">{articles[nextSlug].slug}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <div />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Right inspector */}
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <FileText className="h-3.5 w-3.5" />
              Source Node
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            <div className="font-mono text-foreground break-all">wiki/{article.filePath}</div>
            <div className="flex flex-wrap gap-1">
              {article.tags.map((t) => (
                <Badge key={t} variant="secondary" className="text-[10px]">
                  #{t}
                </Badge>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-2" onClick={onOpenGraph}>
              <Network className="h-3.5 w-3.5" />
              View in Graph
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Link2 className="h-3.5 w-3.5" />
              Outgoing Links ({article.links.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-1.5">
            {article.links.length === 0 ? (
              <span className="text-xs text-muted-foreground">None</span>
            ) : (
              article.links.map((lk) => (
                <button
                  key={lk}
                  type="button"
                  onClick={() => onOpenArticle(lk)}
                  className="rounded-md border bg-muted/40 px-2 py-1 font-mono text-[11px] text-primary transition-colors cursor-pointer hover:bg-primary/10"
                >
                  {lk}
                </button>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" />
              Backlinks ({article.backlinks.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-1.5">
            {article.backlinks.length === 0 ? (
              <span className="text-xs text-muted-foreground">No incoming backlinks yet</span>
            ) : (
              article.backlinks.map((bl) => (
                <button
                  key={bl}
                  type="button"
                  onClick={() => onOpenArticle(bl)}
                  className="rounded-md border bg-card px-2 py-1 font-mono text-[11px] text-foreground transition-colors cursor-pointer hover:border-primary/40 hover:text-primary"
                >
                  {bl}
                </button>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
