"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, MapPin, ArrowLeft, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLATFORM_STATS, toFa } from "@/lib/data";

const HERO_STATS = [
  { value: PLATFORM_STATS.players, label: "بازیکن", suffix: "" },
  { value: PLATFORM_STATS.quests, label: "کوئست", suffix: "" },
  { value: PLATFORM_STATS.averageRating, label: "امتیاز", suffix: "" },
];

export function Hero() {
  const scrollToQuests = () => {
    if (typeof document !== "undefined") {
      document.getElementById("quests")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-gradient text-primary-foreground"
    >
      {/* dot pattern overlay */}
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-40" />
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 size-80 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        {/* Right column (RTL → appears first) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            <Sparkles className="size-3.5" />
            ماجراجویی شهری تعاملی در تهران، اصفهان، کیاسر و نوشهر
          </span>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.4rem]">
            شهر را بازی کنید،
            <br />
            <span className="bg-gradient-to-l from-white via-white to-white/70 bg-clip-text text-transparent">
              نه فقط ببینید
            </span>
          </h1>

          <p className="max-w-xl text-sm leading-7 text-primary-foreground/85 sm:text-base">
            با کوجا، شهر را از طریق ماموریت‌های تعاملی، معماها و شکار گنج
            کشف کنید. موبایل خود را بردارید، به میدان بیایید و داستان شهر را
            بازی کنید.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={scrollToQuests}
              size="lg"
              className="bg-white text-brand shadow-lg hover:bg-white/90"
            >
              <Play className="size-4" />
              کوئست‌ها را ببینید
            </Button>
            <Button
              onClick={() =>
                document
                  .getElementById("how")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-primary-foreground backdrop-blur hover:bg-white/20 hover:text-primary-foreground"
            >
              چگونه کار می‌کند؟
              <ArrowLeft className="size-4" />
            </Button>
          </div>

          {/* Stats row */}
          <div className="mt-4 grid w-full max-w-xl grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur sm:gap-4 sm:p-4">
            {HERO_STATS.map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center"
              >
                <span className="text-xl font-bold sm:text-2xl md:text-3xl nums-fa">
                  {toFa(
                    s.suffix && typeof s.value === "number"
                      ? s.value.toFixed(1)
                      : s.value.toLocaleString("en-US")
                  )}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-primary-foreground/80 sm:text-xs">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Left column — illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
            <Image
              src="/images/hero-illustration.jpg"
              alt="کاوش شهر با کوجا"
              fill
              priority
              sizes="(min-width: 1024px) 32rem, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
          </div>

          {/* floating badge cards */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-2xl border border-white/20 bg-background/95 px-3 py-2 shadow-xl"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-primary-foreground">
              <MapPin className="size-4" />
            </span>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-foreground">
                اکنون آنلاین
              </div>
              <div className="text-[10px] text-muted-foreground nums-fa">
                {toFa(PLATFORM_STATS.players.toLocaleString("en-US"))} بازیکن فعال
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-3 flex items-center gap-2 rounded-2xl border border-white/20 bg-background/95 px-3 py-2 shadow-xl"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gold text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-foreground">
                امتیاز میانگین
              </div>
              <div className="text-[10px] text-muted-foreground nums-fa">
                {toFa(PLATFORM_STATS.averageRating.toFixed(1))} از ۵
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave divider */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-12"
          aria-hidden="true"
        >
          <path
            d="M0,32 C360,60 720,0 1080,28 C1260,42 1380,50 1440,40 L1440,60 L0,60 Z"
            fill="oklch(0.99 0.004 280)"
          />
        </svg>
      </div>
    </section>
  );
}
