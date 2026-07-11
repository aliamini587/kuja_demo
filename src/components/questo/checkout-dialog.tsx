"use client";

import { useState } from "react";
import { ShieldCheck, Loader2, CheckCircle2, CreditCard } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { useQuestoStore } from "./store";
import { questById, toFa, faPrice } from "@/lib/data";
import { toast } from "sonner";

export function CheckoutDialog() {
  const open = useQuestoStore((s) => s.checkoutOpen);
  const setCheckoutOpen = useQuestoStore((s) => s.setCheckoutOpen);
  const cart = useQuestoStore((s) => s.cart);
  const checkout = useQuestoStore((s) => s.checkout);

  const [card, setCard] = useState("۶۰۳۷-۹۹۱۲-۳۴۵۶-۷۸۹۰");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const items = cart
    .map((id) => questById(id))
    .filter((q): q is NonNullable<typeof q> => !!q);
  const total = items.reduce((sum, q) => sum + q.priceToman, 0);

  const reset = () => {
    setDone(false);
    setLoading(false);
    setName("");
  };

  const onClose = (o: boolean) => {
    setCheckoutOpen(o);
    if (!o) setTimeout(reset, 200);
  };

  const onPay = () => {
    if (!name.trim()) {
      toast.error("نام روی کارت را وارد کنید.");
      return;
    }
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      checkout();
      toast.success("پرداخت موفق! کوئست‌ها به کتابخانه شما اضافه شدند.");
    }, 1600);
  };

  return (
    <Dialog open={open && items.length > 0} onOpenChange={onClose}>
      <DialogContent className="max-w-md gap-0 overflow-hidden p-0" showCloseButton>
        <DialogHeader className="sr-only">
          <DialogTitle>تکمیل خرید</DialogTitle>
          <DialogDescription>پرداخت شبیه‌سازی‌شده برای افزودن کوئست‌ها به کتابخانه</DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="flex flex-col items-center gap-4 p-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-teal/15">
              <CheckCircle2 className="size-9 text-teal" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">پرداخت موفق!</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {toFa(items.length)} کوئست به کتابخانه شما اضافه شد.
                {items.some((q) => q.id === "t3" || q.id === "i3") &&
                  " حالا می‌توانید آن‌ها را بازی کنید!"}
              </p>
            </div>
            <div className="w-full rounded-xl border border-border bg-muted/40 p-3 text-right">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">کد پیگیری</span>
                <span className="font-mono font-semibold text-foreground nums-fa">
                  {toFa(Math.floor(Math.random() * 90000000 + 10000000))}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">مبلغ پرداخت‌شده</span>
                <span className="font-bold text-foreground nums-fa">
                  {faPrice(total)}
                </span>
              </div>
            </div>
            <Button
              className="w-full bg-brand-gradient text-primary-foreground"
              onClick={() => onClose(false)}
            >
              رفتن به کتابخانه
            </Button>
          </div>
        ) : (
          <div className="flex flex-col">
            {/* Header */}
            <div className="bg-brand-gradient p-5 text-primary-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5" />
                <h3 className="text-base font-bold">پرداخت امن</h3>
              </div>
              <p className="mt-1 text-xs text-primary-foreground/80">
                اطلاعات کارت هرگز ذخیره نمی‌شود — این یک پرداخت شبیه‌سازی‌شده است.
              </p>
            </div>

            <div className="flex flex-col gap-4 p-5">
              {/* Order summary */}
              <div>
                <h4 className="mb-2 text-xs font-semibold text-muted-foreground">
                  خلاصه سفارش
                </h4>
                <ul className="flex flex-col gap-2">
                  {items.map((q) => (
                    <li
                      key={q.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="line-clamp-1 text-foreground">{q.title}</span>
                      <span className="shrink-0 font-medium text-foreground nums-fa">
                        {faPrice(q.priceToman)}
                      </span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-3" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">مجموع</span>
                  <span className="text-lg font-bold text-brand nums-fa">
                    {faPrice(total)}
                  </span>
                </div>
              </div>

              {/* Card form */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="card" className="text-xs">
                    شماره کارت
                  </Label>
                  <div className="relative">
                    <CreditCard className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="card"
                      value={card}
                      onChange={(e) => setCard(e.target.value)}
                      className="pr-9 font-mono nums-fa"
                      inputMode="numeric"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name" className="text-xs">
                    نام روی کارت
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: نگار محمدی"
                  />
                </div>
              </div>

              <Button
                onClick={onPay}
                disabled={loading}
                className="w-full gap-2 bg-brand-gradient text-primary-foreground shadow-md hover:opacity-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    در حال پردازش…
                  </>
                ) : (
                  <>
                    <ShieldCheck className="size-4" />
                    پرداخت {faPrice(total)}
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
