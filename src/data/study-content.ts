export interface Flashcard {
  id: string;
  clause: string;
  category: string;
  front: string;
  back: string;
  slug: string;
}

export interface QuizQuestion {
  id: string;
  clause: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  slug: string;
}

export interface EventQueueStep {
  region: string;
  group: "design" | "assertion" | "testbench" | "readonly";
  action: string;
  vars: Record<string, string>;
  output?: string;
}

export interface EventQueueScenario {
  id: string;
  title: string;
  subtitle: string;
  clause: string;
  code: string;
  steps: EventQueueStep[];
}

export const FLASHCARDS: Flashcard[] = [
  {
    id: "fc-1",
    clause: "Clause 5.9",
    category: "2023 New",
    front: "How do you write a multiline string literal without escaping quotes or newlines in IEEE 1800-2023?",
    back: 'Use triple-quoted strings (Syntax 5-3): `"""line 1\n"quoted" line 2"""`. Not supported in 1800-2017.',
    slug: "whats-new-2023",
  },
  {
    id: "fc-2",
    clause: "Clause 8.30 / G.7",
    category: "2023 New",
    front: "What problem does `std::weak_reference#(T)` solve?",
    back: "It holds a non-owning handle to a class object without preventing garbage collection. Calling `.get()` returns `null` once the object is no longer strongly reachable.",
    slug: "oop-and-classes",
  },
  {
    id: "fc-3",
    clause: "Clause 8.3 / 8.20",
    category: "2023 New",
    front: "What do `:final`, `:initial`, and `:extends` guarantee in SystemVerilog-2023?",
    back: "`:final` forbids subclassing or overriding; `:initial` asserts a method creates a new virtual slot; `:extends` asserts a method overrides an existing base-class method.",
    slug: "oop-and-classes",
  },
  {
    id: "fc-4",
    clause: "Clause 6.20.3",
    category: "2023 New",
    front: "Which five category qualifiers can restrict `parameter type` declarations in 1800-2023?",
    back: "`type enum`, `type struct`, `type union`, `type class`, and `type interface class`. Violations fail cleanly at elaboration time.",
    slug: "clause-06",
  },
  {
    id: "fc-5",
    clause: "Clause 7.12.5",
    category: "2023 New",
    front: "How does the new 2023 array `map()` method work?",
    back: "Returns a new array transforming each element via `with (...)` and supports `.index` access, e.g., `C = A.map(a) with (a + B[a.index]);`.",
    slug: "data-types-guide",
  },
  {
    id: "fc-6",
    clause: "Clause 4.4",
    category: "Scheduling",
    front: "In which scheduling region do concurrent assertions and `default input #1step` clocking inputs sample signals?",
    back: "The **Preponed** region — guaranteeing clean pre-edge values before any Active-region RTL updates cause race conditions.",
    slug: "scheduling-regions",
  },
  {
    id: "fc-7",
    clause: "Clause 4.4",
    category: "Scheduling",
    front: "What is the exact difference between `$display`, `$strobe`, and `$monitor`?",
    back: "`$display` runs immediately in Active; `$strobe` runs once at Postponed after all NBA updates settle; `$monitor` runs in Postponed whenever a watched argument changes.",
    slug: "scheduling-regions",
  },
  {
    id: "fc-8",
    clause: "Clause 18.11",
    category: "CRV",
    front: "What does calling `obj.randomize(null)` do?",
    back: "Treats all class members as state variables (no new random values generated) and runs in checker mode: returns `1` if constraints hold, `0` otherwise.",
    slug: "constrained-random",
  },
  {
    id: "fc-9",
    clause: "Clause 18.5.10",
    category: "CRV",
    front: "Does `solve a before b;` change the legal solution space of a constraint?",
    back: "No! It only changes the **probability distribution** of solutions by solving `a` first. It is also illegal on `randc` variables.",
    slug: "constrained-random",
  },
  {
    id: "fc-10",
    clause: "Clause 16.9",
    category: "SVA",
    front: "Compare `|->` and `|=>` implication operators in concurrent assertions.",
    back: "`|->` (overlapping) starts evaluating the consequent on the **same** clock cycle the antecedent completes. `|=>` (non-overlapping) starts on the **next** clock cycle.",
    slug: "assertions-sva",
  },
  {
    id: "fc-11",
    clause: "Clause 19.5",
    category: "Coverage",
    front: "What is the default `auto_bin_max` value for an implicit `coverpoint`?",
    back: "**64 bins**. Signals wider than 6 bits are silently grouped into range buckets unless you override `auto_bin_max` or define explicit bins.",
    slug: "functional-coverage",
  },
  {
    id: "fc-12",
    clause: "Annex B",
    category: "2023 Compat",
    front: "How many new reserved keywords were added between IEEE 1800-2017 and 1800-2023?",
    back: "**Zero!** Both editions reserve the exact same **248 keywords** in Annex B Table B.1.",
    slug: "annex-b",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-1",
    clause: "Annex B",
    question: "How many reserved keywords are defined in Annex B (Table B.1) of IEEE Std 1800-2023?",
    options: ["248 (same as 1800-2017)", "256 (+8 new keywords)", "261 (+13 new keywords)", "235 (-13 deprecated)"],
    correctIndex: 0,
    explanation: "Verified directly against both 1800-2017.pdf and 1800-2023.pdf: 2023 intentionally adds zero new reserved keywords, using colon-prefixed qualifiers (:final, :initial, :extends) instead.",
    slug: "annex-b",
  },
  {
    id: "q-2",
    clause: "Clause 4.4",
    question: "Which scheduling region evaluates concurrent assertion properties after NBA updates settle?",
    options: ["Active", "Preponed", "Observed", "Postponed"],
    correctIndex: 2,
    explanation: "Concurrent assertions *sample* in Preponed and *evaluate* in Observed — cleanly separating RTL (Active/NBA) from testbench action blocks (Reactive).",
    slug: "scheduling-regions",
  },
  {
    id: "q-3",
    clause: "Clause 8.30",
    question: "When calling `wr.get()` on a `std::weak_reference#(pkt)` whose object has no strong handles left, what happens?",
    options: [
      "Runtime fatal error",
      "Returns `null` (or collected handle)",
      "Resurrects the object permanently",
      "Returns a shallow copy",
    ],
    correctIndex: 1,
    explanation: "Weak references never keep an object strongly reachable; once garbage collected, `.get()` safely returns `null`.",
    slug: "oop-and-classes",
  },
  {
    id: "q-4",
    clause: "Clause 9.3.2",
    question: "Inside a `for` loop spawning `fork ... join_none` threads, how do you ensure each thread sees its own loop index?",
    options: [
      "Declare `static int idx = i;` inside the fork",
      "Declare `automatic int idx = i;` inside the loop before `fork`",
      "Use `join_any` instead of `join_none`",
      "Wrap `i` in `wait(i.triggered)`",
    ],
    correctIndex: 1,
    explanation: "Without an `automatic` per-iteration snapshot before `fork...join_none`, every spawned thread reads the shared loop variable after the loop finishes.",
    slug: "ipc-and-dpi",
  },
  {
    id: "q-5",
    clause: "Clause 18.11",
    question: "In IEEE 1800-2023, what is the effect of `txn.randomize(null)`?",
    options: [
      "Sets all `rand` variables to 0",
      "Disables all constraints for one call",
      "Acts as a constraint checker without modifying any variable",
      "Triggers `post_randomize()` only",
    ],
    correctIndex: 2,
    explanation: "Passing `null` marks zero random variables for that call, so the solver checks whether the current state satisfies all active constraints and returns 1 or 0.",
    slug: "constrained-random",
  },
  {
    id: "q-6",
    clause: "Clause 7.12.5",
    question: "Which IEEE 1800-2023 array method produces a new element-wise transformed array with `.index` access?",
    options: ["`A.transform(x)`", "`A.map(a) with (a + B[a.index])`", "`A.reduce()`", "`A.unique_index()`"],
    correctIndex: 1,
    explanation: "IEEE 1800-2023 introduces `map()` (Clause 7.12.5) with functional `with (...)` syntax and `item.index`.",
    slug: "whats-new-2023",
  },
];

export const EVENT_QUEUE_SCENARIOS: EventQueueScenario[] = [
  {
    id: "nba-swap",
    title: "Nonblocking Swap vs $display / $strobe",
    subtitle: "Watch why <= prevents flip-flop race conditions in Clause 4",
    clause: "4.4 & 10.4.2",
    code: `// Initial state: a = 1, b = 0
always @(posedge clk) begin
  a <= b;
  b <= a;
  $display("Active:  a=%0d b=%0d", a, b);
  $strobe ("Postpnd: a=%0d b=%0d", a, b);
end`,
    steps: [
      {
        region: "Preponed",
        group: "readonly",
        action: "Snapshot pre-edge values for assertions and clocking #1step inputs.",
        vars: { a: "1", b: "0", "NBA Queue": "[]" },
      },
      {
        region: "Active",
        group: "design",
        action: "Evaluate RHS of `a <= b` (0) and `b <= a` (1). Push LHS updates to NBA queue without mutating `a` or `b` yet.",
        vars: { a: "1", b: "0", "NBA Queue": "[a←0, b←1]" },
      },
      {
        region: "Active",
        group: "design",
        action: "Execute `$display(...)` immediately using still-unupdated Active values.",
        vars: { a: "1", b: "0", "NBA Queue": "[a←0, b←1]" },
        output: "Active:  a=1 b=0",
      },
      {
        region: "Inactive",
        group: "design",
        action: "No `#0` zero-delay events scheduled. Advance to NBA region.",
        vars: { a: "1", b: "0", "NBA Queue": "[a←0, b←1]" },
      },
      {
        region: "NBA",
        group: "design",
        action: "Commit scheduled LHS updates simultaneously: `a` becomes 0, `b` becomes 1.",
        vars: { a: "0", b: "1", "NBA Queue": "[]" },
      },
      {
        region: "Observed",
        group: "assertion",
        action: "Evaluate concurrent assertions using Preponed samples.",
        vars: { a: "0", b: "1", "NBA Queue": "[]" },
      },
      {
        region: "Reactive",
        group: "testbench",
        action: "Run program blocks, assertion action blocks, and clocking drives.",
        vars: { a: "0", b: "1", "NBA Queue": "[]" },
      },
      {
        region: "Postponed",
        group: "readonly",
        action: "Read-only end of time slot. Execute `$strobe(...)` seeing settled swapped values!",
        vars: { a: "0", b: "1", "NBA Queue": "[]" },
        output: "Postpnd: a=0 b=1",
      },
    ],
  },
  {
    id: "sva-preponed",
    title: "SVA Sampling + Program Reactive Block",
    subtitle: "How Preponed sampling shields SVA from TB drives at the same posedge",
    clause: "4.4, 14.4 & 16.5",
    code: `// Before posedge clk: req = 0, gnt = 0
always_ff @(posedge clk) req <= 1'b1;

assert property (@(posedge clk) req |-> gnt)
  else $error("SVA fired in Reactive!");

program tb;
  initial @(posedge clk) gnt = 1'b1;
endprogram`,
    steps: [
      {
        region: "Preponed",
        group: "readonly",
        action: "SVA samples `req = 0`, `gnt = 0` strictly BEFORE any Active or Reactive write.",
        vars: { req: "0", gnt: "0", "SVA Sample": "req=0, gnt=0" },
      },
      {
        region: "Active",
        group: "design",
        action: "DUT `always_ff` schedules `req <= 1'b1` into NBA.",
        vars: { req: "0", gnt: "0", "SVA Sample": "req=0, gnt=0" },
      },
      {
        region: "NBA",
        group: "design",
        action: "`req` updates to `1` for the new cycle.",
        vars: { req: "1", gnt: "0", "SVA Sample": "req=0, gnt=0" },
      },
      {
        region: "Observed",
        group: "assertion",
        action: "Evaluate `req |-> gnt` using Preponed sample (`0 |-> 0` → vacuous pass!).",
        vars: { req: "1", gnt: "0", "SVA Sample": "req=0, gnt=0" },
        output: "SVA: vacuous pass (Preponed req=0)",
      },
      {
        region: "Reactive",
        group: "testbench",
        action: "`program tb` executes `gnt = 1'b1` cleanly in Reactive without corrupting DUT Active or SVA Preponed values.",
        vars: { req: "1", gnt: "1", "SVA Sample": "req=0, gnt=0" },
        output: "TB (Reactive): drove gnt=1",
      },
      {
        region: "Postponed",
        group: "readonly",
        action: "Both `req=1` and `gnt=1` are settled for waveform dumps & `$monitor`.",
        vars: { req: "1", gnt: "1", "SVA Sample": "req=0, gnt=0" },
      },
    ],
  },
];
