"use client";

import Image from "next/image";
import { ShoppingBag, Trash2, X, Lock, Check } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useQuestoStore } from "./store";
import { questById, toFa, faPrice, categoryLabel } from "@/lib/data";
import { isPlayable } from "@/lib/playable-quests";

export function CartSheet() {
  const open = useQuestoStore((s) => s.cartOpen);
  const setOpen = useQuestoStore((s) => s.setCartOpen);
  const cart = useQuestoStore((s) => s.cart);
  const removeFromCart = useQuestoStore((s) => s.removeFromCart);
  const setCheckoutOpen = useQuestoStore((s) => s.setCheckoutOpen);
  const library = useQuestoStore((s) => s.library);

  const items = cart
    .map((id) => questById(id))
    .filter((q): q is NonNullable<typeof q> => !!q);

  const total = items.reduce((sum, q) => sum + q.priceToman, 0);
  const playableCount = items.filter((q) => isPlayable(q.id)).length;

  const onCheckout = () => {
    setOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-5 text-brand" />
            سبد خرید
            {items.length > 0 && (
              <Badge className="bg-brand text-primary-foreground nums-fa">
                {toFa(items.length)}
              </Badge>
            )}
          </SheetTitle>
          <SheetDescription className="sr-only">
            کوئست‌های انتخابی شما برای خرید
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-muted">
              <ShoppingBag className="size-7 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">سبد شما خالی است</p>
            <p className="text-xs text-muted-foreground">
              کوئست‌های مورد علاقه را به سبد اضافه کنید تا آن‌ها را بازی کنید.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => setOpen(false)}
            >
              مشاهده کوئست‌ها
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <ul className="flex flex-col gap-3 p-4">
                {items.map((q) => {
                  const owned = library.includes(q.id);
                  return (
                    <li
                      key={q.id}
                      className="flex gap-3 rounded-xl border border-border bg-card p-3"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={q.image}
                          alt={q.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="line-clamp-1 text-sm font-semibold text-foreground">
                            {q.title}
                          </h4>
                          <button
                            onClick={() => removeFromCart(q.id)}
                            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                            aria-label="حذف از سبد"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {categoryLabel(q.category)} ·{" "}
                          {q.city === "tehran" ? "تهران" : "اصفهان"}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-1.5">
                          <span className="text-xs font-bold text-foreground nums-fa">
                            {faPrice(q.priceToman)}
                          </span>
                          {owned ? (
                            <Badge className="bg-teal/15 text-teal" variant="secondary">
                              <Check className="size-3" />
                              در کتابخانه
                            </Badge>
                          ) : isPlayable(q.id) ? (
                            <Badge className="bg-gold/15 text-gold" variant="secondary">
                              قابل بازی
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-muted-foreground">
                              رزرو تور
                            </Badge>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </ScrollArea>

            <div className="border-t border-border p-4">
              {playableCount > 0 && (
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-gold/10 px-3 py-2 text-[11px] text-gold">
                  <Lock className="size-3.5" />
                  <span className="nums-fa">
                    {toFa(playableCount)} کوئست پس از خرید، قابل بازی است.
                  </span>
                </div>
              )}
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">مجموع</span>
                <span className="text-lg font-bold text-foreground nums-fa">
                  {faPrice(total)}
                </span>
              </div>
              <Separator className="mb-3" />
              <Button
                onClick={onCheckout}
                className="w-full gap-2 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
              >
                <Lock className="size-4" />
                پرداخت و افزودن به کتابخانه
              </Button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                پرداخت شبیه‌سازی‌شده — بدون هزینه واقعی
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
