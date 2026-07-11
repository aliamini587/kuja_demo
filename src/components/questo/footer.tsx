"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Instagram,
  Twitter,
  Send,
  Mail,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, CITIES } from "@/lib/data";
import { toast } from "sonner";
import { useQuestoStore } from "./store";

const COMPANY_LINKS = [
  { href: "#", label: "درباره ما" },
  { href: "#", label: "تماس با ما" },
  { href: "#faq", label: "سوالات متداول" },
  { href: "#", label: "قوانین و مقررات" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("لطفاً ایمیل خود را وارد کنید.");
      return;
    }
    // very loose validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("ایمیل معتبر نیست.");
      return;
    }
    toast.success("عضویت شما در خبرنامه ثبت شد ✅");
    setEmail("");
  };

  const goToCity = (cityId: "tehran" | "isfahan") => {
    setSelectedCity(cityId);
    setSelectedCategory("all");
    if (typeof document !== "undefined") {
      setTimeout(() => {
        document
          .getElementById("quests")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  const goToCategory = (catId: string) => {
    setSelectedCategory(catId as never);
    if (typeof document !== "undefined") {
      setTimeout(() => {
        document
          .getElementById("quests")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {/* Brand + social */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link
              href="#top"
              className="flex items-center gap-2.5"
              aria-label="کوجا — خانه"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow">
                <Compass className="size-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                کوجا
              </span>
            </Link>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              پلتفرم بازی‌های کاوش شهری در ایران. شهرها را از طریق ماموریت‌ها و
              معماها کشف کنید.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="اینستاگرام"
                className="grid size-9 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="توییتر"
                className="grid size-9 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="تلگرام"
                className="grid size-9 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                <Send className="size-4" />
              </a>
            </div>
          </div>

          {/* Cities */}
          <div>
            <h3 className="text-sm font-bold text-foreground">شهرها</h3>
            <ul className="mt-3 space-y-2">
              {CITIES.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => goToCity(c.id)}
                    className="text-xs text-muted-foreground transition-colors hover:text-brand"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories (top 4) */}
          <div>
            <h3 className="text-sm font-bold text-foreground">دسته‌بندی‌ها</h3>
            <ul className="mt-3 space-y-2">
              {CATEGORIES.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => goToCategory(c.id)}
                    className="text-xs text-muted-foreground transition-colors hover:text-brand"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-foreground">شرکت</h3>
            <ul className="mt-3 space-y-2">
              {COMPANY_LINKS.map((l, i) => (
                <li key={i}>
                  <Link
                    href={l.href}
                    className="text-xs text-muted-foreground transition-colors hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h3 className="text-sm font-bold text-foreground">خبرنامه</h3>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              از کوئست‌های جدید و تخفیف‌های ویژه باخبر شوید.
            </p>
            <form onSubmit={onSubscribe} className="mt-3 space-y-2">
              <div className="relative">
                <Mail className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  inputMode="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="h-9 pr-8 text-left"
                  aria-label="ایمیل"
                />
              </div>
              <Button
                type="submit"
                size="sm"
                className="w-full bg-brand text-primary-foreground hover:bg-brand-dark"
              >
                عضویت
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-[11px] text-muted-foreground nums-fa">
            © ۱۴۰۳ کوجا — تمام حقوق محفوظ است.
          </p>
          <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            ساخته‌شده با
            <Heart className="size-3 fill-rose text-rose" />
            در تهران، اصفهان، کیاسر و نوشهر
          </p>
        </div>
      </div>
    </footer>
  );
}
