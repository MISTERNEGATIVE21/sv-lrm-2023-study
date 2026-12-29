import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FLASHCARDS, QUIZ_QUESTIONS } from "@/data/study-content";

export function FlashcardsView({
  ratings,
  quizScore,
  onRateCard,
  onSaveQuizScore,
  onOpenArticle,
}: {
  ratings: Record<string, "again" | "good" | "easy">;
  quizScore: { correct: number; total: number } | null;
  onRateCard: (id: string, rating: "again" | "good" | "easy") => void;
  onSaveQuizScore: (correct: number, total: number) => void;
  onOpenArticle: (slug: string) => void;
}) {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const card = FLASHCARDS[cardIdx];
  const question = QUIZ_QUESTIONS[qIdx];

  const handleSelectOption = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question.correctIndex) setCorrectCount((c) => c + 1);
  };

  const handleNextQuestion = () => {
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      onSaveQuizScore(correctCount, QUIZ_QUESTIONS.length);
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const resetQuiz = () => {
    setQIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-mono text-2xl font-bold tracking-tight">Active Recall Studio</h1>
        <p className="text-sm text-muted-foreground">
          Reinforce high-yield IEEE Std 1800-2023 rules with 3D flashcards and clause-cited quizzes.
        </p>
      </div>

      <Tabs defaultValue="flashcards">
        <TabsList>
          <TabsTrigger value="flashcards">Flashcards ({FLASHCARDS.length})</TabsTrigger>
          <TabsTrigger value="quiz">Quick Quiz ({QUIZ_QUESTIONS.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="flashcards" className="space-y-4">
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
              <span>
                Card {cardIdx + 1} / {FLASHCARDS.length}
              </span>
              <span>
                Reviewed: {Object.keys(ratings).length} / {FLASHCARDS.length}
              </span>
            </div>

            <div
              onClick={() => setFlipped((f) => !f)}
              className="perspective-1000 cursor-pointer select-none"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label="Flip flashcard"
            >
              <div
                className={`preserve-3d relative min-h-[260px] w-full transition-transform duration-500 ${
                  flipped ? "rotate-y-180" : ""
                }`}
              >
                {/* Front */}
                <Card className="backface-hidden absolute inset-0 flex flex-col justify-between p-6 border-primary/25">
                  <div className="flex items-center justify-between">
                    <Badge variant="default">{card.clause}</Badge>
                    <Badge variant="secondary">{card.category}</Badge>
                  </div>
                  <div className="py-6 text-center font-mono text-base md:text-lg font-semibold leading-snug">
                    {card.front}
                  </div>
                  <div className="text-center text-xs text-muted-foreground">
                    Click card or press Space to reveal answer
                  </div>
                </Card>

                {/* Back */}
                <Card className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between p-6 border-emerald-500/35 bg-emerald-500/5">
                  <div className="flex items-center justify-between">
                    <Badge variant="emerald">Answer · {card.clause}</Badge>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenArticle(card.slug);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:underline cursor-pointer"
                    >
                      Open guide <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="py-4 text-sm md:text-[15px] leading-relaxed text-foreground">
                    {card.back}
                  </div>
                  <div className="text-center text-xs text-muted-foreground">
                    Rate your recall below to save progress
                  </div>
                </Card>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
                }}
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </Button>
              <div className="flex items-center gap-2">
                {(["again", "good", "easy"] as const).map((r) => (
                  <Button
                    key={r}
                    size="sm"
                    variant={ratings[card.id] === r ? "default" : "outline"}
                    onClick={() => {
                      onRateCard(card.id, r);
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                    }}
                    className="capitalize"
                  >
                    {r}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                }}
              >
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="quiz">
          <Card className="mx-auto max-w-2xl">
            {finished ? (
              <CardContent className="p-8 text-center space-y-4">
                <div className="font-mono text-4xl font-bold text-primary">
                  {correctCount}/{QUIZ_QUESTIONS.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  {correctCount >= 5
                    ? "Rock-solid mastery of IEEE Std 1800-2023 fundamentals!"
                    : "Solid warm-up — revisit the highlighted clauses to lock it in."}
                </div>
                <Button onClick={resetQuiz}>
                  <RotateCcw className="h-4 w-4" /> Retake Quiz
                </Button>
              </CardContent>
            ) : (
              <>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="default">{question.clause}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      Question {qIdx + 1} / {QUIZ_QUESTIONS.length}
                      {quizScore ? ` · Best: ${quizScore.correct}/${quizScore.total}` : ""}
                    </span>
                  </div>
                  <CardTitle className="text-base md:text-lg pt-2 leading-snug">
                    {question.question}
                  </CardTitle>
                  <CardDescription>Select one answer to check against the LRM.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {question.options.map((opt, idx) => {
                    const isPicked = selected === idx;
                    const isRight = idx === question.correctIndex;
                    let cls = "border-border bg-card hover:border-primary/40 hover:bg-muted/40";
                    if (selected !== null) {
                      if (isRight) cls = "border-emerald-500 bg-emerald-500/10 text-foreground";
                      else if (isPicked) cls = "border-rose-500 bg-rose-500/10 text-foreground";
                      else cls = "opacity-55";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-all cursor-pointer ${cls}`}
                      >
                        <span>{opt}</span>
                        {selected !== null && isRight && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        )}
                        {selected !== null && isPicked && !isRight && (
                          <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}

                  {selected !== null && (
                    <div className="mt-4 space-y-3 rounded-lg border bg-muted/50 p-4">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        <strong className="text-foreground">Explanation: </strong>
                        {question.explanation}
                      </p>
                      <div className="flex items-center justify-between">
                        <Button variant="ghost" size="sm" onClick={() => onOpenArticle(question.slug)}>
                          Open {question.slug} <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                        <Button size="sm" onClick={handleNextQuestion}>
                          {qIdx + 1 >= QUIZ_QUESTIONS.length ? "Finish Quiz" : "Next Question"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
