import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const SV_KEYWORDS = new Set([
  "module", "endmodule", "program", "endprogram", "interface", "endinterface",
  "package", "endpackage", "checker", "endchecker", "class", "endclass",
  "extends", "implements", "virtual", "pure", "super", "this", "new",
  "local", "protected", "static", "automatic", "context", "ref", "extern",
  "function", "endfunction", "task", "endtask", "return", "void",
  "initial", "final", "always", "always_comb", "always_ff", "always_latch",
  "begin", "end", "fork", "join", "join_any", "join_none",
  "if", "else", "iff", "case", "casex", "casez", "endcase", "default",
  "unique", "unique0", "priority", "for", "foreach", "while", "do", "repeat",
  "forever", "break", "continue", "disable", "wait", "assign",
  "logic", "bit", "byte", "shortint", "int", "longint", "integer", "reg",
  "wire", "time", "real", "string", "enum", "struct", "union", "packed",
  "typedef", "type", "signed", "unsigned", "const", "var", "parameter",
  "localparam", "input", "output", "inout", "import", "export", "modport",
  "clocking", "endclocking", "posedge", "negedge", "edge", "property",
  "endproperty", "sequence", "endsequence", "assert", "assume", "cover",
  "restrict", "expect", "rand", "randc", "constraint", "solve", "before",
  "soft", "dist", "inside", "with", "covergroup", "endgroup", "coverpoint",
  "cross", "bins", "ignore_bins", "illegal_bins", "binsof", "bind",
  "genvar", "generate", "endgenerate", "null", "true", "false",
]);

function highlightLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === "/" && line[i + 1] === "/") {
      nodes.push(
        <span key={key++} className="text-slate-400 italic">
          {line.slice(i)}
        </span>
      );
      break;
    }
    // Triple-quoted string delimiter
    if (line.slice(i, i + 3) === '"""') {
      nodes.push(
        <span key={key++} className="text-emerald-300 font-semibold">
          {'"""'}
        </span>
      );
      i += 3;
      continue;
    }
    // Double-quoted string
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && (line[j] !== '"' || line[j - 1] === "\\")) j++;
      if (j < line.length) j++;
      nodes.push(
        <span key={key++} className="text-emerald-300">
          {line.slice(i, j)}
        </span>
      );
      i = j;
      continue;
    }
    // 2023 :final / :initial / :extends specifiers
    if (line[i] === ":") {
      const m = line.slice(i).match(/^:(final|initial|extends)\b/);
      if (m) {
        nodes.push(
          <span key={key++} className="text-amber-300 font-semibold">
            {m[0]}
          </span>
        );
        i += m[0].length;
        continue;
      }
    }
    // System task/function ($error, $display, etc.)
    if (line[i] === "$") {
      const m = line.slice(i).match(/^\$[a-zA-Z_][a-zA-Z0-9_]*/);
      if (m) {
        nodes.push(
          <span key={key++} className="text-cyan-300">
            {m[0]}
          </span>
        );
        i += m[0].length;
        continue;
      }
    }
    // Compiler directive / timescale / #1step
    if (line[i] === "#" || line[i] === "`") {
      const m = line.slice(i).match(/^[#`][a-zA-Z0-9_]+/);
      if (m) {
        nodes.push(
          <span key={key++} className="text-violet-300">
            {m[0]}
          </span>
        );
        i += m[0].length;
        continue;
      }
    }
    // Sized/unsized numeric literals
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z0-9_]/.test(line[i - 1]))) {
      const m = line.slice(i).match(/^\d+(?:'[bBhHdDoO][0-9a-fA-F_xXzZ]+)?/);
      if (m) {
        nodes.push(
          <span key={key++} className="text-orange-300">
            {m[0]}
          </span>
        );
        i += m[0].length;
        continue;
      }
    }
    // Identifier / keyword
    if (/[a-zA-Z_]/.test(line[i])) {
      const m = line.slice(i).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
      if (m) {
        const word = m[0];
        if (SV_KEYWORDS.has(word)) {
          nodes.push(
            <span key={key++} className="text-sky-300 font-medium">
              {word}
            </span>
          );
        } else {
          nodes.push(<span key={key++}>{word}</span>);
        }
        i += word.length;
        continue;
      }
    }
    // Other char
    nodes.push(<span key={key++}>{line[i]}</span>);
    i++;
  }
  return nodes;
}

export function CodeBlock({
  code,
  language = "systemverilog",
  label,
  className,
}: {
  code: string;
  language?: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950 text-slate-100",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-3 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          {label ?? language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] text-slate-400 transition-colors cursor-pointer hover:bg-slate-800 hover:text-slate-100"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 text-[12.5px] leading-relaxed font-mono">
        <code>
          {code.split("\n").map((line, idx) => (
            <div key={idx} className="min-h-[1.25rem]">
              {language === "systemverilog" || language === "sv" || language === "verilog"
                ? highlightLine(line)
                : line}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
