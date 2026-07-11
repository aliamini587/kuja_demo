import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST /api/leaderboard/add — award points after completing a quest
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { playerName, city, points } = body ?? {};

    if (!playerName || !city || !points) {
      return NextResponse.json(
        { ok: false, error: "playerName, city, points الزامی است." },
        { status: 400 }
      );
    }

    const name = String(playerName).trim();
    const cityName = String(city);
    const pts = Number(points) || 0;

    const existing = await db.leaderboardEntry.findUnique({
      where: { playerName_city: { playerName: name, city: cityName } },
    });

    if (existing) {
      const updated = await db.leaderboardEntry.update({
        where: { id: existing.id },
        data: {
          questsCompleted: existing.questsCompleted + 1,
          totalPoints: existing.totalPoints + pts,
        },
      });
      return NextResponse.json({ ok: true, entry: updated });
    }

    const created = await db.leaderboardEntry.create({
      data: {
        playerName: name,
        city: cityName,
        questsCompleted: 1,
        totalPoints: pts,
      },
    });
    return NextResponse.json({ ok: true, entry: created });
  } catch (err) {
    console.error("leaderboard/add error", err);
    return NextResponse.json(
      { ok: false, error: "خطا در ثبت امتیاز." },
      { status: 500 }
    );
  }
}
