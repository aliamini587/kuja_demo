"use client";

import Image from "next/image";
import {
  Clock,
  MapPin,
  Gauge,
  Languages,
  Star,
  CalendarCheck,
  MessageSquare,
  Check,
  CircleDot,
  Sparkles,
  ShoppingBag,
  Play,
  CheckCircle2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  questById,
  toFa,
  faPrice,
  categoryLabel,
  difficultyLabel,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Stars } from "./icons";
import { useQuestoStore } from "./store";
import { isPlayable } from "@/lib/playable-quests";
import { toast } from "sonner";

const DIFFICULTY_COLOR = {
  easy: "bg-teal/15 text-teal",
  medium: "bg-gold/15 text-gold",
  hard: "bg-rose/15 text-rose",
} as const;

export function QuestDetailDialog() {
  const open = useQuestoStore((s) => s.detailOpen);
  const activeQuestId = useQuestoStore((s) => s.activeQuestId);
  const closeQuestDetail = useQuestoStore((s) => s.closeQuestDetail);
  const openBooking = useQuestoStore((s) => s.openBooking);
  const openReviews = useQuestoStore((s) => s.openReviews);
  const addToCart = useQuestoStore((s) => s.addToCart);
  const cart = useQuestoStore((s) => s.cart);
  const library = useQuestoStore((s) => s.library);
  const startPlay = useQuestoStore((s) => s.startPlay);

  const quest = activeQuestId ? questById(activeQuestId) : undefined;
  const inCart = quest ? cart.includes(quest.id) : false;
  const owned = quest ? library.includes(quest.id) : false;
  const playable = quest ? isPlayable(quest.id) : false;

  return (
    <Dialog
      open={open && !!quest}
      onOpenChange={(o) => {
        if (!o) closeQuestDetail();
      }}
    >
      <DialogContent
        showCloseButton
        className="max-h-[92vh] max-w-3xl gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        {quest && (
          <>
            <DialogHeader className="sr-only">
              <DialogTitle>{quest.title}</DialogTitle>
              <DialogDescription>{quest.shortDescription}</DialogDescription>
            </DialogHeader>

            <ScrollArea className="max-h-[92vh]">
              {/* Hero image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={quest.image}
                  alt={quest.title}
                  fill
                  sizes="(min-width: 768px) 48rem, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />

                {/* Top badges */}
                <div className="absolute right-4 top-4 flex flex-wrap gap-1.5">
                  {quest.isBestseller && (
                    <Badge className="bg-gold text-primary-foreground shadow">
                      پرفروش
                    </Badge>
                  )}
                  {quest.isFeatured && (
                    <Badge className="bg-brand text-primary-foreground shadow">
                      <Sparkles className="size-3" />
                      ویژه
                    </Badge>
                  )}
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
                    {categoryLabel(quest.category)}
                  </span>
                  <h2 className="mt-2 text-xl font-bold sm:text-2xl md:text-3xl">
                    {quest.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Stars rating={quest.rating} size={12} />
                      <span className="font-semibold nums-fa">
                        {toFa(quest.rating.toFixed(1))}
                      </span>
                    </span>
                    <span className="nums-fa">
                      ({toFa(quest.reviewsCount)} نظر)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 p-4 sm:p-6">
                {/* Description */}
                <p className="text-sm leading-7 text-foreground/90 sm:text-base">
                  {quest.longDescription}
                </p>

                {/* Meta grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <MetaItem
                    icon={<Clock className="size-4" />}
                    label="مدت زمان"
                    value={`${toFa(quest.durationMin)} دقیقه`}
                  />
                  <MetaItem
                    icon={<MapPin className="size-4" />}
                    label="مسافت"
                    value={`${toFa(quest.distanceKm)} کیلومتر`}
                  />
                  <MetaItem
                    icon={<Gauge className="size-4" />}
                    label="سختی"
                    value={difficultyLabel(quest.difficulty)}
                    chipClass={
                      DIFFICULTY_COLOR[quest.difficulty]
                    }
                  />
                  <MetaItem
                    icon={<Languages className="size-4" />}
                    label="زبان"
                    value={quest.language}
                  />
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                    <Star className="size-4 text-gold" />
                    نقاط برجسته
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {quest.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs leading-6 text-foreground/85 sm:text-sm"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-teal" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stops timeline */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                    <MapPin className="size-4 text-brand" />
                    ایستگاه‌های مسیر
                  </h3>
                  <ol className="relative space-y-3 border-r-2 border-brand-light/30 pr-4">
                    {quest.stops.map((s, i) => (
                      <li key={i} className="relative">
                        <span className="absolute -right-[1.42rem] top-1 grid size-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-primary-foreground nums-fa">
                          {toFa(i + 1)}
                        </span>
                        <div className="rounded-xl border border-border bg-background/60 p-3">
                          <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                            <CircleDot className="size-3.5 text-brand" />
                            {s.title}
                          </div>
                          <p className="mt-1 text-xs leading-6 text-muted-foreground">
                            {s.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* What to bring */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                    <Sparkles className="size-4 text-gold" />
                    همراه داشته باشید
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {quest.whatToBring.map((b, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/80"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price + actions */}
                <div className="flex flex-col gap-4 border-t border-border pt-4">
                  <div className="flex flex-row items-center justify-between gap-3">
                    <div className="leading-tight">
                      <div className="text-xs text-muted-foreground">
                        قیمت هر نفر
                      </div>
                      <div className="text-xl font-bold text-foreground nums-fa sm:text-2xl">
                        {faPrice(quest.priceToman)}
                      </div>
                    </div>
                    {playable && (
                      <Badge className="bg-gold/15 text-gold" variant="secondary">
                        <Sparkles className="size-3" />
                        پس از خرید، قابل بازی
                      </Badge>
                    )}
                  </div>

                  {/* Primary action */}
                  {owned ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 rounded-lg bg-teal/10 px-3 py-2 text-xs text-teal">
                        <CheckCircle2 className="size-4" />
                        این کوئست در کتابخانه شماست.
                        {playable && " می‌توانید همین حالا بازی کنید!"}
                      </div>
                      {playable ? (
                        <Button
                          onClick={() => {
                            closeQuestDetail();
                            startPlay(quest.id);
                          }}
                          className="gap-1.5 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
                        >
                          <Play className="size-4" />
                          شروع بازی
                        </Button>
                      ) : null}
                    </div>
                  ) : (
                    <Button
                      onClick={() => {
                        if (inCart) {
                          toast("این کوئست از قبل در سبد شماست.");
                        } else {
                          addToCart(quest.id);
                          toast.success("به سبد خرید اضافه شد!");
                        }
                      }}
                      disabled={inCart}
                      className="gap-1.5 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
                    >
                      {inCart ? (
                        <>
                          <Check className="size-4" />
                          در سبد شما
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="size-4" />
                          افزودن به سبد
                        </>
                      )}
                    </Button>
                  )}

                  {/* Secondary actions */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() => openReviews(quest.id)}
                      className="gap-1.5"
                    >
                      <MessageSquare className="size-4" />
                      دیدن نظرات
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => openBooking(quest.id)}
                      className="gap-1.5"
                    >
                      <CalendarCheck className="size-4" />
                      رزرو تور
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function MetaItem({
  icon,
  label,
  value,
  chipClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  chipClass?: string;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-background/60 p-3">
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        {icon}
        {label}
      </div>
      <div
        className={cn(
          "text-xs font-semibold text-foreground sm:text-sm",
          chipClass &&
            "inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[11px]"
        )}
      >
        <span className={chipClass}>{value}</span>
      </div>
    </div>
  );
}
