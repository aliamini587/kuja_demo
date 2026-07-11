"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Lightbulb,
  ArrowLeft,
  Check,
  AlertCircle,
  PartyPopper,
  Award,
  Trophy,
  Sparkles,
  RotateCcw,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuestoStore } from "./store";
import { questById, toFa } from "@/lib/data";
import {
  getPlayable,
  isAnswerCorrect,
  normalizeAnswer,
  type PlayableStep,
} from "@/lib/playable-quests";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function PlayQuest() {
  const playingQuestId = useQuestoStore((s) => s.playingQuestId);
  const exitPlay = useQuestoStore((s) => s.exitPlay);
  const playProgress = useQuestoStore((s) => s.playProgress);
  const advanceStep = useQuestoStore((s) => s.advanceStep);
  const completePlay = useQuestoStore((s) => s.completePlay);

  const quest = playingQuestId ? questById(playingQuestId) : undefined;
  const playable = playingQuestId ? getPlayable(playingQuestId) : undefined;
  const progress = playingQuestId ? playProgress[playingQuestId] : undefined;

  if (!quest || !playable || !progress) return null;

  const totalSteps = playable.steps.length;
  const isFinale = progress.currentStep >= totalSteps;
  const currentStep: PlayableStep | undefined = isFinale
    ? undefined
    : playable.steps[progress.currentStep];

  const onExit = () => {
    if (!progress.completed) {
      // confirm only if mid-game
    }
    exitPlay();
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between gap-3 border-b border-border bg-brand-gradient px-4 py-3 text-primary-foreground">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onExit}
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/15 transition-colors hover:bg-white/25"
            aria-label="خروج از بازی"
          >
            <X className="size-5" />
          </button>
          <div className="min-w-0">
            <h2 className="line-clamp-1 text-sm font-bold sm:text-base">
              {quest.title}
            </h2>
            <p className="text-[11px] text-primary-foreground/80 nums-fa">
              {progress.completed
                ? "بازی تکمیل شد"
                : `گام ${toFa(progress.currentStep + 1)} از ${toFa(totalSteps)}`}
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <Badge className="bg-white/15 text-primary-foreground">
            {quest.city === "tehran" ? "تهران" : "اصفهان"}
          </Badge>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1.5 w-full bg-muted">
        <div
          className="h-full bg-brand-gradient transition-all duration-500"
          style={{
            width: `${
              progress.completed
                ? 100
                : ((progress.currentStep + (isFinale ? 1 : 0)) / totalSteps) * 100
            }%`,
          }}
        />
      </div>

      {/* Body */}
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
          <AnimatePresence mode="wait">
            {isFinale ? (
              <FinaleView
                key="finale"
                quest={quest}
                playable={playable}
                earnedPoints={progress.earnedPoints}
                onExit={onExit}
                onReplay={() => {
                  completePlay(quest.id, 0); // clear completed flag handled by reset elsewhere
                  // Use store reset via exit + restart pattern:
                  useQuestoStore.getState().resetPlay(quest.id);
                  useQuestoStore.getState().startPlay(quest.id);
                }}
              />
            ) : currentStep ? (
              <StepView
                key={currentStep.id}
                questImage={quest.image}
                step={currentStep}
                stepIndex={progress.currentStep}
                totalSteps={totalSteps}
                onCorrect={() => {
                  if (progress.currentStep + 1 >= totalSteps) {
                    completePlay(quest.id, playable.finale.points);
                    toast.success("آخرین معما حل شد! تبریک!");
                    // Award points to the leaderboard (best-effort)
                    fetch("/api/leaderboard/add", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        playerName: "بازیکن کوئستو",
                        city: quest.city,
                        points: playable.finale.points,
                      }),
                    }).catch(() => {});
                  } else {
                    advanceStep(quest.id);
                    toast.success("درست است! گام بعدی باز شد.");
                  }
                }}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Single step view                                                    */
/* ------------------------------------------------------------------ */
function StepView({
  questImage,
  step,
  stepIndex,
  totalSteps,
  onCorrect,
}: {
  questImage: string;
  step: PlayableStep;
  stepIndex: number;
  totalSteps: number;
  onCorrect: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [revealed, setRevealed] = useState(false);

  const onSubmit = () => {
    if (step.puzzle.type === "choice" && selectedChoice === null) {
      toast.error("یک گزینه را انتخاب کنید.");
      return;
    }
    if (step.puzzle.type === "text" && !answer.trim()) {
      toast.error("پاسخ خود را وارد کنید.");
      return;
    }
    const correct = isAnswerCorrect(
      step.puzzle,
      answer,
      selectedChoice ?? undefined
    );
    if (correct) {
      setStatus("correct");
      setRevealed(true);
    } else {
      setStatus("wrong");
      toast.error("پاسخ درست نیست. دوباره تلاش کنید یا راهنما را ببینید.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-5"
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full bg-brand text-sm font-bold text-primary-foreground nums-fa">
          {toFa(stepIndex + 1)}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <MapPin className="size-3" />
            {step.location}
          </div>
          <h3 className="text-sm font-bold text-foreground">{step.title}</h3>
        </div>
        <Badge variant="outline" className="nums-fa text-muted-foreground">
          {toFa(stepIndex + 1)}/{toFa(totalSteps)}
        </Badge>
      </div>

      {/* Story card with image */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="relative aspect-[2/1] w-full">
          <Image
            src={questImage}
            alt={step.title}
            fill
            sizes="(min-width: 768px) 48rem, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent" />
          <div className="absolute bottom-3 right-4 text-white">
            <Sparkles className="size-4 text-gold" />
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-sm leading-8 text-foreground/90 sm:text-[15px]">
            {step.story}
          </p>
        </div>
      </div>

      {/* Puzzle card */}
      <div
        className={cn(
          "rounded-2xl border-2 bg-card p-4 shadow-sm transition-colors sm:p-5",
          status === "correct"
            ? "border-teal/50"
            : status === "wrong"
              ? "border-rose/50"
              : "border-border"
        )}
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-gold/15 text-gold">
            <Lightbulb className="size-4" />
          </span>
          <h4 className="text-sm font-bold text-foreground">معمای این گام</h4>
        </div>

        <p className="mb-4 text-sm leading-7 text-foreground/90">
          {step.puzzle.question}
        </p>

        {/* Answer input */}
        {step.puzzle.type === "text" ? (
          <div className="flex flex-col gap-2">
            <Input
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                if (status === "wrong") setStatus("idle");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !revealed) onSubmit();
              }}
              placeholder={step.puzzle.placeholder}
              className={cn(
                "text-sm",
                status === "correct" && "border-teal",
                status === "wrong" && "border-rose"
              )}
              disabled={revealed}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {step.puzzle.choices?.map((choice, idx) => {
              const isSelected = selectedChoice === idx;
              const isCorrectChoice =
                revealed && idx === step.puzzle.correctChoice;
              const isWrongChoice =
                status === "wrong" && isSelected && !revealed;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (revealed) return;
                    setSelectedChoice(idx);
                    if (status === "wrong") setStatus("idle");
                  }}
                  disabled={revealed}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-right text-sm transition-all",
                    isCorrectChoice &&
                      "border-teal bg-teal/10 text-teal",
                    isWrongChoice && "border-rose bg-rose/10 text-rose",
                    !isCorrectChoice &&
                      !isWrongChoice &&
                      isSelected &&
                      "border-brand bg-brand/5 text-foreground",
                    !isCorrectChoice &&
                      !isWrongChoice &&
                      !isSelected &&
                      "border-border hover:border-brand/50 hover:bg-accent",
                    revealed && !isCorrectChoice && "opacity-50"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full border text-xs font-bold nums-fa",
                        isCorrectChoice
                          ? "border-teal bg-teal text-primary-foreground"
                          : isSelected
                            ? "border-brand bg-brand text-primary-foreground"
                            : "border-border text-muted-foreground"
                      )}
                    >
                      {isCorrectChoice ? (
                        <Check className="size-3.5" />
                      ) : (
                        toFa(["۱", "۲", "۳", "۴"][idx] ?? idx + 1)
                      )}
                    </span>
                    {choice}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Status feedback */}
        {status === "wrong" && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-rose/10 px-3 py-2 text-xs text-rose">
            <AlertCircle className="size-4 shrink-0" />
            پاسخ درست نیست. می‌توانید از راهنما کمک بگیرید.
          </div>
        )}

        {/* Hint */}
        {!revealed && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!showHint ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHint(true)}
                className="gap-1.5 text-gold hover:bg-gold/10"
              >
                <Lightbulb className="size-4" />
                نمایش راهنما
              </Button>
            ) : (
              <div className="flex items-start gap-2 rounded-lg bg-gold/10 px-3 py-2 text-xs leading-6 text-gold">
                <Lightbulb className="mt-0.5 size-3.5 shrink-0" />
                <span>{step.puzzle.hint}</span>
              </div>
            )}
            <Button
              onClick={onSubmit}
              className="mr-auto gap-1.5 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
            >
              بررسی پاسخ
            </Button>
          </div>
        )}

        {/* Reveal + next */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-xl border border-teal/30 bg-teal/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-teal">
                  <Check className="size-4" />
                  <span className="text-sm font-bold">آفرین! درست بود.</span>
                </div>
                <p className="text-sm leading-7 text-foreground/90">
                  {step.reveal}
                </p>
              </div>
              <Button
                onClick={onCorrect}
                className="mt-4 w-full gap-2 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
              >
                گام بعدی
                <ArrowLeft className="size-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Finale view                                                         */
/* ------------------------------------------------------------------ */
function FinaleView({
  quest,
  playable,
  earnedPoints,
  onExit,
  onReplay,
}: {
  quest: NonNullable<ReturnType<typeof questById>>;
  playable: NonNullable<ReturnType<typeof getPlayable>>;
  earnedPoints: number;
  onExit: () => void;
  onReplay: () => void;
}) {
  const points = playable.finale.points;
  const date = useMemo(
    () => new Date().toLocaleDateString("fa-IR"),
    []
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center gap-6 py-4 text-center"
    >
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="relative"
      >
        <div className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
        <div className="relative grid size-24 place-items-center rounded-full bg-brand-gradient text-primary-foreground shadow-2xl">
          <Trophy className="size-12 text-gold" />
        </div>
      </motion.div>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
          <PartyPopper className="size-3.5" />
          ماموریت تکمیل شد!
        </div>
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
          {playable.finale.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-8 text-muted-foreground">
          {playable.finale.message}
        </p>
      </div>

      {/* Points */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center">
          <div className="grid size-14 place-items-center rounded-full bg-gold/15">
            <Award className="size-7 text-gold" />
          </div>
          <span className="mt-1.5 text-lg font-bold text-foreground nums-fa">
            +{toFa(points)}
          </span>
          <span className="text-[11px] text-muted-foreground">امتیاز</span>
        </div>
        <div className="h-12 w-px bg-border" />
        <div className="flex flex-col items-center">
          <div className="grid size-14 place-items-center rounded-full bg-brand/15">
            <Trophy className="size-7 text-brand" />
          </div>
          <span className="mt-1.5 text-sm font-bold text-foreground">
            رده‌بندی
          </span>
          <span className="text-[11px] text-muted-foreground">به‌روز شد</span>
        </div>
      </div>

      {/* Certificate */}
      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-brand/30 bg-card shadow-lg">
        <div className="bg-brand-gradient px-5 py-3 text-center text-primary-foreground">
          <div className="flex items-center justify-center gap-2 text-sm font-bold">
            <Award className="size-4" />
            گواهی پایان ماموریت
          </div>
        </div>
        <div className="p-5 text-right">
          <p className="text-xs leading-7 text-foreground/85">
            {playable.finale.certificateText}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
            <span>
              تاریخ: <span className="nums-fa">{date}</span>
            </span>
            <span className="font-semibold text-brand">کوئستو</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
        <Button
          onClick={onExit}
          className="flex-1 gap-2 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
        >
          بازگشت به کتابخانه
        </Button>
        <Button
          variant="outline"
          onClick={onReplay}
          className="gap-2"
        >
          <RotateCcw className="size-4" />
          بازی دوباره
        </Button>
      </div>
    </motion.div>
  );
}
