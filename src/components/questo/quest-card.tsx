"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MapPin, Gauge, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  faPrice,
  toFa,
  categoryLabel,
  difficultyLabel,
} from "@/lib/data";
import type { Quest } from "@/lib/types";
import { Stars } from "./icons";
import { useQuestoStore } from "./store";

const DIFFICULTY_COLOR: Record<Quest["difficulty"], string> = {
  easy: "bg-teal/15 text-teal",
  medium: "bg-gold/15 text-gold",
  hard: "bg-rose/15 text-rose",
};

export function QuestCard({ quest, index = 0 }: { quest: Quest; index?: number }) {
  const openQuestDetail = useQuestoStore((s) => s.openQuestDetail);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
    >
      <button
        onClick={() => openQuestDetail(quest.id)}
        className="relative block aspect-video w-full overflow-hidden text-right"
        aria-label={`جزئیات ${quest.title}`}
      >
        <Image
          src={quest.image}
          alt={quest.title}
          fill
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 22rem, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute right-3 top-3 flex flex-wrap gap-1.5">
          {quest.isBestseller && (
            <Badge className="bg-gold text-primary-foreground shadow">
              پرفروش
            </Badge>
          )}
          {quest.isFeatured && (
            <Badge className="bg-brand text-primary-foreground shadow">
              ویژه
            </Badge>
          )}
        </div>

        {/* Bottom-left category pill */}
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            {categoryLabel(quest.category)}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <button
          onClick={() => openQuestDetail(quest.id)}
          className="text-right"
        >
          <h3 className="line-clamp-1 text-base font-bold text-foreground transition-colors group-hover:text-brand sm:text-lg">
            {quest.title}
          </h3>
        </button>
        <p className="line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
          {quest.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Stars rating={quest.rating} size={13} />
          <span className="text-xs font-semibold text-foreground nums-fa">
            {toFa(quest.rating.toFixed(1))}
          </span>
          <span className="text-[11px] text-muted-foreground nums-fa">
            ({toFa(quest.reviewsCount)} نظر)
          </span>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 nums-fa">
            <Clock className="size-3.5" />
            {toFa(quest.durationMin)} دقیقه
          </span>
          <span className="inline-flex items-center gap-1 nums-fa">
            <MapPin className="size-3.5" />
            {toFa(quest.distanceKm)} کیلومتر
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
              DIFFICULTY_COLOR[quest.difficulty]
            )}
          >
            <Gauge className="size-3" />
            {difficultyLabel(quest.difficulty)}
          </span>
        </div>

        {/* Footer: price + button */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="leading-tight">
            <div className="text-[10px] text-muted-foreground">شروع از</div>
            <div className="text-sm font-bold text-foreground nums-fa">
              {faPrice(quest.priceToman)}
            </div>
          </div>
          <Button
            onClick={() => openQuestDetail(quest.id)}
            size="sm"
            className="bg-brand text-primary-foreground hover:bg-brand-dark"
          >
            جزئیات و رزرو
            <ArrowLeft className="size-3.5" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
