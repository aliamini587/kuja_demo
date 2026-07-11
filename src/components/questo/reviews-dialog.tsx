"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Loader2,
  MessageSquare,
  Send,
  Star,
  MessageCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { questById, toFa } from "@/lib/data";
import { useQuestoStore } from "./store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  questId: string;
  playerName: string;
  rating: number;
  comment: string;
  date: string;
}

export function ReviewsDialog() {
  const reviewsQuestId = useQuestoStore((s) => s.reviewsQuestId);
  const closeReviews = useQuestoStore((s) => s.closeReviews);

  const quest = reviewsQuestId ? questById(reviewsQuestId) : undefined;
  const open = !!quest;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);

  // submit form
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);

  const fetchReviews = useCallback(async () => {
    if (!quest) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/reviews?questId=${encodeURIComponent(quest.id)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (data?.ok) setReviews(data.reviews);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [quest]);

  useEffect(() => {
    if (open) fetchReviews();
  }, [open, fetchReviews]);

  // reset on close
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setName("");
        setRating(5);
        setComment("");
        setSubmitting(false);
        setTouched(false);
        setReviews([]);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!quest) {
    return (
      <Dialog open={false} onOpenChange={() => closeReviews()}>
        <DialogContent />
      </Dialog>
    );
  }

  const avg =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : quest.rating;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (name.trim().length < 2 || comment.trim().length < 4) {
      toast.error("لطفاً نام و متن نظر را کامل وارد کنید.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questId: quest.id,
          playerName: name.trim(),
          rating,
          comment: comment.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "خطا در ثبت نظر");
      }
      toast.success("نظر شما ثبت شد. سپاس از اشتراک‌گذاری ✅");
      setName("");
      setRating(5);
      setComment("");
      setTouched(false);
      await fetchReviews();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "خطا در ارتباط با سرور.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) closeReviews();
      }}
    >
      <DialogContent className="max-h-[92vh] max-w-2xl gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b border-border bg-brand-gradient-soft p-5 text-right">
          <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
            <MessageSquare className="size-5 text-brand" />
            نظرات کاربران
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {quest.title}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 p-5">
          {/* Stats row */}
          <div className="flex items-center justify-between rounded-xl border border-border bg-background/60 p-3">
            <div className="flex items-center gap-2">
              <Star className="size-5 fill-gold text-gold" />
              <div className="leading-tight">
                <div className="text-lg font-bold text-foreground nums-fa">
                  {toFa(avg.toFixed(1))}
                </div>
                <div className="text-[11px] text-muted-foreground nums-fa">
                  از ۵ — {toFa(reviews.length)} نظر
                </div>
              </div>
            </div>
            <div className="text-[11px] text-muted-foreground">
              {reviews.length === 0
                ? "اولین نظر را ثبت کنید!"
                : "بر اساس نظرات واقعی کاربران"}
            </div>
          </div>

          {/* Submit form */}
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3 rounded-xl border border-border bg-background/60 p-4"
          >
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-foreground">
              <Send className="size-4 text-brand" />
              ثبت نظر شما
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-medium">نام شما</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام و نام خانوادگی"
                  className="h-9"
                />
                {touched && name.trim().length < 2 && (
                  <span className="text-[11px] text-rose">نام را وارد کنید</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-medium">امتیاز</Label>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const n = i + 1;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`امتیاز ${toFa(n)}`}
                        className="rounded p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={cn(
                            "size-6 transition-colors",
                            n <= rating
                              ? "fill-gold text-gold"
                              : "fill-muted text-muted"
                          )}
                        />
                      </button>
                    );
                  })}
                  <span className="ms-2 text-xs text-muted-foreground nums-fa">
                    {toFa(rating)} از ۵
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium">متن نظر</Label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="تجربه خود را بنویسید…"
                rows={3}
                className="resize-none text-sm"
              />
              {touched && comment.trim().length < 4 && (
                <span className="text-[11px] text-rose">
                  متن نظر کوتاه است
                </span>
              )}
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={submitting}
                className="gap-1.5 bg-brand text-primary-foreground hover:bg-brand-dark"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    در حال ثبت…
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    ثبت نظر
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* List */}
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-foreground">
              <MessageCircle className="size-4 text-brand" />
              نظرات کاربران
            </h3>
            <ScrollArea className="max-h-80 custom-scroll rounded-xl border border-border bg-background/60">
              <div className="divide-y divide-border">
                {loading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex gap-3 p-3">
                      <Skeleton className="size-9 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-2 w-full" />
                        <Skeleton className="h-2 w-3/4" />
                      </div>
                    </div>
                  ))
                ) : reviews.length === 0 ? (
                  <div className="p-6 text-center text-xs text-muted-foreground">
                    هنوز نظری ثبت نشده است. اولین نفر باشید!
                  </div>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="flex gap-3 p-3">
                      <Avatar className="size-9 border border-brand-light/30">
                        <AvatarFallback className="bg-brand-light/15 text-xs font-bold text-brand">
                          {r.playerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="text-sm font-semibold text-foreground">
                            {r.playerName}
                          </span>
                          <span className="text-[10px] text-muted-foreground nums-fa">
                            {r.date}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "size-3",
                                i < r.rating
                                  ? "fill-gold text-gold"
                                  : "fill-muted text-muted"
                              )}
                            />
                          ))}
                        </div>
                        <p className="mt-1.5 text-xs leading-6 text-foreground/85">
                          {r.comment}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
