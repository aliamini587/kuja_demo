"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Trophy, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeading } from "./icons";
import { toFa } from "@/lib/data";
import { cn } from "@/lib/utils";

interface LeaderRow {
  rank: number;
  playerName: string;
  city: string;
  questsCompleted: number;
  totalPoints: number;
}

const MEDAL = ["🥇", "🥈", "🥉"];

export function Leaderboard() {
  const [rows, setRows] = useState<LeaderRow[] | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBoard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leaderboard", { cache: "no-store" });
      const data = await res.json();
      if (data?.ok) setRows(data.leaderboard);
    } catch {
      // ignore network error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBoard();
  }, [fetchBoard]);

  return (
    <section
      id="leaderboard"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="جدول رده‌بندی"
          title="بهترین کاشف‌های شهر"
          subtitle="هر ماموریت تکمیل‌شده، امتیاز می‌آورد. آیا شما هم جزو برترین‌ها می‌خواهید باشید؟"
        />

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {/* header */}
          <div className="flex items-center justify-between border-b border-border bg-brand-gradient-soft px-4 py-3">
            <div className="flex items-center gap-2 text-foreground">
              <Trophy className="size-5 text-gold" />
              <span className="text-sm font-bold">برترین بازیکنان</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchBoard}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw
                className={cn("size-3.5", loading && "animate-spin")}
              />
              به‌روزرسانی
            </Button>
          </div>

          {/* column headers */}
          <div className="grid grid-cols-[3rem_1fr_5rem_5.5rem] gap-2 border-b border-border bg-muted/40 px-4 py-2 text-[11px] font-semibold text-muted-foreground sm:grid-cols-[4rem_1fr_7rem_7rem] sm:text-xs">
            <div className="text-center">رتبه</div>
            <div>بازیکن</div>
            <div className="text-center">شهر</div>
            <div className="text-center">امتیاز</div>
          </div>

          {/* rows */}
          <ScrollArea className="max-h-96">
            <div className="divide-y divide-border">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[3rem_1fr_5rem_5.5rem] items-center gap-2 px-4 py-3 sm:grid-cols-[4rem_1fr_7rem_7rem]"
                  >
                    <Skeleton className="mx-auto h-7 w-7 rounded-full" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="mx-auto h-4 w-10" />
                    <Skeleton className="mx-auto h-4 w-14" />
                  </div>
                ))
              ) : rows && rows.length > 0 ? (
                rows.map((r, i) => {
                  const top3 = r.rank <= 3;
                  return (
                    <motion.div
                      key={`${r.playerName}-${r.city}`}
                      initial={{ opacity: 0, x: 8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.03 }}
                      className={cn(
                        "grid grid-cols-[3rem_1fr_5rem_5.5rem] items-center gap-2 px-4 py-3 transition-colors sm:grid-cols-[4rem_1fr_7rem_7rem]",
                        top3
                          ? "bg-brand-light/10"
                          : "hover:bg-accent/40"
                      )}
                    >
                      <div className="text-center text-base font-bold nums-fa">
                        {top3 ? (
                          <span className="text-lg">{MEDAL[r.rank - 1]}</span>
                        ) : (
                          <span className="text-muted-foreground">
                            {toFa(r.rank)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-foreground">
                          {r.playerName}
                        </div>
                        <div className="text-[11px] text-muted-foreground nums-fa">
                          {toFa(r.questsCompleted)} ماموریت تکمیل شده
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground sm:text-xs">
                        <MapPin className="size-3" />
                        {r.city}
                      </div>
                      <div className="text-center text-sm font-bold text-brand nums-fa">
                        {toFa(r.totalPoints.toLocaleString("en-US"))}
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                  هنوز هیچ بازیکنی ثبت نشده است. اولین نفر باشید!
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </section>
  );
}
