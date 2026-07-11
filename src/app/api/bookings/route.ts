import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { QUESTS } from "@/lib/data";

// POST /api/bookings — create a new booking
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      questId,
      playerName,
      phone,
      email,
      playDate,
      players,
    } = body ?? {};

    if (!questId || !playerName || !phone || !playDate || !players) {
      return NextResponse.json(
        { ok: false, error: "اطلاعات رزرو ناقص است." },
        { status: 400 }
      );
    }

    const quest = QUESTS.find((q) => q.id === questId);
    if (!quest) {
      return NextResponse.json(
        { ok: false, error: "کوئست مورد نظر یافت نشد." },
        { status: 404 }
      );
    }

    const totalPrice = quest.priceToman * Number(players);

    const booking = await db.booking.create({
      data: {
        questId: quest.id,
        questTitle: quest.title,
        city: quest.city,
        playerName: String(playerName).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : null,
        playDate: String(playDate),
        players: Number(players),
        totalPrice,
        status: "confirmed",
      },
    });

    // Also bump leaderboard (best-effort)
    try {
      const existing = await db.leaderboardEntry.findUnique({
        where: {
          playerName_city: {
            playerName: String(playerName).trim(),
            city: quest.city,
          },
        },
      });
      if (existing) {
        await db.leaderboardEntry.update({
          where: { id: existing.id },
          data: {
            questsCompleted: existing.questsCompleted + 1,
            totalPoints: existing.totalPoints + 100,
          },
        });
      } else {
        await db.leaderboardEntry.create({
          data: {
            playerName: String(playerName).trim(),
            city: quest.city,
            questsCompleted: 1,
            totalPoints: 100,
          },
        });
      }
    } catch {
      // leaderboard is best-effort; ignore failures
    }

    return NextResponse.json({ ok: true, booking });
  } catch (err) {
    console.error("booking error", err);
    return NextResponse.json(
      { ok: false, error: "خطا در ثبت رزرو." },
      { status: 500 }
    );
  }
}

// GET /api/bookings — list recent bookings (for admin/demo)
export async function GET() {
  try {
    const bookings = await db.booking.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ ok: true, bookings });
  } catch {
    return NextResponse.json({ ok: true, bookings: [] });
  }
}
