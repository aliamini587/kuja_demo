"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Menu, Sparkles, ShoppingBag, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { CitySwitcher } from "./city-switcher";
import { useQuestoStore, useCartCount, useLibraryCount } from "./store";
import { cn } from "@/lib/utils";
import { toFa } from "@/lib/data";

const NAV_LINKS = [
  { href: "#cities", label: "شهرها" },
  { href: "#quests", label: "کوئست‌ها" },
  { href: "#categories", label: "دسته‌بندی‌ها" },
  { href: "#leaderboard", label: "جدول رده‌بندی" },
  { href: "#faq", label: "سوالات متداول" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);
  const setCartOpen = useQuestoStore((s) => s.setCartOpen);
  const cartCount = useCartCount();
  const libraryCount = useLibraryCount();

  const onStartClick = () => {
    setSelectedCity("all");
    setSelectedCategory("all");
    if (typeof document !== "undefined") {
      document.getElementById("quests")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const onLibraryClick = () => {
    document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="#top"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="کوئستو — خانه"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-md">
            <Compass className="size-5" />
          </span>
          <span className="hidden text-lg font-bold tracking-tight text-foreground sm:inline">
            کوئستو
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right cluster: city switcher (desktop) + library + cart + CTA + mobile sheet */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <CitySwitcher className="hidden md:inline-flex" size="sm" />

          {/* Library button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onLibraryClick}
            aria-label="کتابخانه من"
            className="relative"
          >
            <BookOpen className="size-5" />
            {libraryCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-teal text-[9px] font-bold text-primary-foreground nums-fa">
                {toFa(libraryCount)}
              </span>
            )}
          </Button>

          {/* Cart button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCartOpen(true)}
            aria-label="سبد خرید"
            className="relative"
          >
            <ShoppingBag className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-brand text-[9px] font-bold text-primary-foreground nums-fa">
                {toFa(cartCount)}
              </span>
            )}
          </Button>

          <Button
            onClick={onStartClick}
            size="sm"
            className="hidden bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95 sm:inline-flex"
          >
            <Sparkles className="size-4" />
            شروع کنید
          </Button>

          {/* Mobile sheet */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="باز کردن منو"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-brand-gradient text-primary-foreground">
                    <Compass className="size-4" />
                  </span>
                  کوئستو
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                <div className="mb-2">
                  <span className="mb-2 block text-xs font-semibold text-muted-foreground">
                    شهر
                  </span>
                  <CitySwitcher size="sm" />
                </div>
                {NAV_LINKS.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <Link
                      href={l.href}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                      )}
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <button
                    onClick={onLibraryClick}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen className="size-4 text-teal" />
                      کتابخانه من
                    </span>
                    {libraryCount > 0 && (
                      <span className="rounded-full bg-teal px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground nums-fa">
                        {toFa(libraryCount)}
                      </span>
                    )}
                  </button>
                </SheetClose>
                <SheetClose asChild>
                  <button
                    onClick={() => setCartOpen(true)}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="size-4 text-brand" />
                      سبد خرید
                    </span>
                    {cartCount > 0 && (
                      <span className="rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground nums-fa">
                        {toFa(cartCount)}
                      </span>
                    )}
                  </button>
                </SheetClose>
              </div>
              <div className="mt-auto p-4">
                <SheetClose asChild>
                  <Button
                    onClick={onStartClick}
                    className="w-full bg-brand-gradient text-primary-foreground"
                  >
                    <Sparkles className="size-4" />
                    شروع کنید
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
