"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Loader2,
  Users,
  User,
  Phone,
  Mail,
  Calendar,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { questById, faPrice, toFa } from "@/lib/data";
import { useQuestoStore } from "./store";
import { toast } from "sonner";

const PLAYER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

interface BookingResult {
  id: string;
  questTitle: string;
  players: number;
  totalPrice: number;
  playDate: string;
}

export function BookingDialog() {
  const bookingQuestId = useQuestoStore((s) => s.bookingQuestId);
  const closeBooking = useQuestoStore((s) => s.closeBooking);

  const quest = bookingQuestId ? questById(bookingQuestId) : undefined;
  const open = !!quest;

  const [playerName, setPlayerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [playDate, setPlayDate] = useState("");
  const [players, setPlayers] = useState("2");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<BookingResult | null>(null);
  const [touched, setTouched] = useState(false);

  // reset form when quest changes / dialog closes
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setPlayerName("");
        setPhone("");
        setEmail("");
        setPlayDate("");
        setPlayers("2");
        setSubmitting(false);
        setSuccess(null);
        setTouched(false);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!quest) {
    return (
      <Dialog open={false} onOpenChange={() => closeBooking()}>
        <DialogContent />
      </Dialog>
    );
  }

  const totalPrice = quest.priceToman * Number(players);
  const nameValid = playerName.trim().length >= 2;
  const phoneValid = /^0?\d{10,11}$/.test(phone.replace(/[\s-]/g, ""));
  const dateValid = !!playDate;
  const formValid = nameValid && phoneValid && dateValid;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!formValid) {
      toast.error("لطفاً اطلاعات رزرو را کامل و معتبر وارد کنید.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questId: quest.id,
          playerName: playerName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          playDate,
          players: Number(players),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "خطا در ثبت رزرو");
      }
      const b = data.booking;
      setSuccess({
        id: String(b.id),
        questTitle: b.questTitle,
        players: b.players,
        totalPrice: b.totalPrice,
        playDate: b.playDate,
      });
      toast.success("رزرو شما با موفقیت ثبت شد ✅");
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
        if (!o) closeBooking();
      }}
    >
      <DialogContent className="max-w-lg gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b border-border bg-brand-gradient-soft p-5 text-right">
          <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
            <CalendarCheck className="size-5 text-brand" />
            {success ? "رزرو ثبت شد" : "رزرو کوئست"}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {quest.title}
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="flex flex-col items-center gap-4 p-6 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-teal/15 text-teal">
              <CheckCircle2 className="size-9" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                رزرو شما ثبت شد!
              </h3>
              <p className="mt-1 text-xs leading-6 text-muted-foreground">
                لینک دسترسی به زودی برای شما ارسال خواهد شد. کد پیگیری رزرو:
              </p>
            </div>
            <div className="w-full rounded-xl border border-border bg-background/60 p-3 text-right text-xs">
              <Row label="کد پیگیری">
                <span className="font-mono font-bold text-brand nums-fa">
                  {toFa(success.id.slice(-8).toUpperCase())}
                </span>
              </Row>
              <Row label="کوئست">{success.questTitle}</Row>
              <Row label="تاریخ">
                <span className="nums-fa">{toFa(success.playDate)}</span>
              </Row>
              <Row label="تعداد نفرات">
                <span className="nums-fa">{toFa(success.players)} نفر</span>
              </Row>
              <Row label="مبلغ کل">
                <span className="font-bold text-foreground nums-fa">
                  {faPrice(success.totalPrice)}
                </span>
              </Row>
            </div>
            <Button
              onClick={closeBooking}
              className="mt-2 w-full bg-brand text-primary-foreground hover:bg-brand-dark"
            >
              بستن
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4 p-5">
            {/* price summary */}
            <div className="flex items-center justify-between rounded-xl border border-border bg-background/60 p-3">
              <div className="text-xs text-muted-foreground">مبلغ کل</div>
              <div className="text-base font-bold text-foreground nums-fa">
                {faPrice(totalPrice)}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="نام و نام خانوادگی"
                icon={<User className="size-4" />}
                error={touched && !nameValid ? "نام را وارد کنید" : undefined}
              >
                <Input
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="مثلاً: نگار محمدی"
                  className="h-9"
                />
              </Field>

              <Field
                label="شماره موبایل"
                icon={<Phone className="size-4" />}
                error={
                  touched && !phoneValid
                    ? "شماره موبایل معتبر وارد کنید"
                    : undefined
                }
              >
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  dir="ltr"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="h-9 text-left"
                />
              </Field>

              <Field
                label="ایمیل (اختیاری)"
                icon={<Mail className="size-4" />}
              >
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  dir="ltr"
                  placeholder="email@example.com"
                  className="h-9 text-left"
                />
              </Field>

              <Field
                label="تاریخ بازی"
                icon={<Calendar className="size-4" />}
                error={
                  touched && !dateValid ? "تاریخ را انتخاب کنید" : undefined
                }
              >
                <Input
                  value={playDate}
                  onChange={(e) => setPlayDate(e.target.value)}
                  type="date"
                  dir="ltr"
                  className="h-9 text-left"
                />
              </Field>
            </div>

            <Field
              label="تعداد نفرات"
              icon={<Users className="size-4" />}
            >
              <Select value={players} onValueChange={setPlayers}>
                <SelectTrigger className="h-9 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PLAYER_OPTIONS.map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      <span className="nums-fa">{toFa(n)} نفر</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={closeBooking}
                disabled={submitting}
              >
                انصراف
              </Button>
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
                    <CalendarCheck className="size-4" />
                    تایید و رزرو
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  icon,
  error,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        {icon}
        {label}
      </Label>
      {children}
      {error && <span className="text-[11px] text-rose">{error}</span>}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border/60 py-1 last:border-b-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground">{children}</span>
    </div>
  );
}
