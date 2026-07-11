"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Library, Play, RotateCcw, CheckCircle2, Lock, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useQuestoStore } from "./store";
import {
  questById,
  toFa,
  categoryLabel,
  difficultyLabel,
} from "@/lib/data";
import { isPlayable, PLAYABLE_QUESTS } from "@/lib/playable-quests";

export function LibrarySection() {
  const library = useQuestoStore((s) => s.library);
  const startPlay = useQuestoStore((s) => s.startPlay);
  const resetPlay = useQuestoStore((s) => s.resetPlay);
  const playProgress = useQuestoStore((s) => s.playProgress);
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const items = library
    .map((id) => questById(id))
    .filter((q): q is NonNullable<typeof q> => !!q);

  if (items.length === 0) return null;

  const onBrowse = () => {
    setSelectedCity("all");
    setSelectedCategory("all");
    document.getElementById("quests")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="library"
      className="scroll-mt-24 border-y border-border bg-brand-gradient-soft py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              <Library className="size-3.5" />
              کتابخانه شخصی شما
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              کوئست‌های من
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              کوئست‌هایی که خریده‌اید اینجا نمایش داده می‌شوند. روی{" "}
              <span className="font-semibold text-brand">شروع بازی</span> بزنید تا
              وارد ماجراجویی شوید — پیشرفت شما به‌صورت خودکار ذخیره می‌شود.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onBrowse}>
            افزودن کوئست جدید
          </Button>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((q, i) => {
            const playable = isPlayable(q.id);
            const prog = playProgress[q.id];
            const totalSteps = PLAYABLE_QUESTS[q.id]?.steps.length ?? 1;
            const completed = prog?.completed;
            const inProgress = playable && prog && !completed && prog.currentStep > 0;
            const pct = completed
              ? 100
              : prog
                ? Math.round((prog.currentStep / totalSteps) * 100)
                : 0;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="group overflow-hidden p-0">
                  {/* Image */}
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={q.image}
                      alt={q.title}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />

                    {completed && (
                      <div className="absolute right-3 top-3">
                        <Badge className="bg-teal text-primary-foreground shadow">
                          <CheckCircle2 className="size-3" />
                          تکمیل شده
                        </Badge>
                      </div>
                    )}
                    {playable && !completed && (
                      <div className="absolute right-3 top-3">
                        <Badge className="bg-gold text-primary-foreground shadow">
                          قابل بازی
                        </Badge>
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <span className="text-[11px] text-white/80">
                        {categoryLabel(q.category)} ·{" "}
                        {q.city === "tehran" ? "تهران" : "اصفهان"}
                      </span>
                      <h3 className="mt-0.5 text-base font-bold leading-tight">
                        {q.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col gap-3 p-4">
                    {!playable && (
                      <div className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                        <Lock className="size-3.5" />
                        این کوئست به‌زودی قابل بازی می‌شود. فعلاً می‌توانید رزرو تور
                        انجام دهید.
                      </div>
                    )}

                    {playable && (
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>پیشرفت</span>
                          <span className="nums-fa font-medium text-foreground">
                            {completed
                              ? "تکمیل شده"
                              : `${toFa(prog?.currentStep ?? 0)} از ${toFa(totalSteps)}`}
                          </span>
                        </div>
                        <Progress value={pct} className="h-2" />
                        {completed && (
                          <div className="flex items-center gap-1.5 text-[11px] text-teal">
                            <CheckCircle2 className="size-3" />
                            <span className="nums-fa">
                              {toFa(prog?.earnedPoints ?? 0)} امتیاز کسب شده
                            </span>
                          </div>
                        )}
                        {inProgress && (
                          <div className="flex items-center gap-1.5 text-[11px] text-gold">
                            <Clock className="size-3" />
                            در حال بازی — ادامه دهید
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span>{difficultyLabel(q.difficulty)}</span>
                      <span>·</span>
                      <span className="nums-fa">
                        {toFa(q.durationMin)} دقیقه
                      </span>
                    </div>

                    {/* Action */}
                    {playable ? (
                      <div className="flex gap-2">
                        <Button
                          onClick={() => startPlay(q.id)}
                          className="flex-1 gap-1.5 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
                        >
                          <Play className="size-4" />
                          {completed
                            ? "بازی دوباره"
                            : inProgress
                              ? "ادامه بازی"
                              : "شروع بازی"}
                        </Button>
                        {(completed || inProgress) && (
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => resetPlay(q.id)}
                            aria-label="شروع دوباره"
                            title="شروع دوباره"
                          >
                            <RotateCcw className="size-4" />
                          </Button>
                        )}
                      </div>
                    ) : (
                      <Button variant="outline" className="w-full" disabled>
                        <Lock className="size-4" />
                        به‌زودی قابل بازی
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
