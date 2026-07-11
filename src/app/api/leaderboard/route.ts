import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { STATIC_LEADERBOARD } from "@/lib/data";

// GET /api/leaderboard — merged static seed + dynamic entries
export async function GET() {
  const dynamic = await db.leaderboardEntry
    .findMany({ orderBy: { totalPoints: "desc" }, take: 50 })
    .catch(() => []);

  const merged = [
    ...dynamic.map((e) => ({
      playerName: e.playerName,
      city: e.city,
      questsCompleted: e.questsCompleted,
      totalPoints: e.totalPoints,
      source: "dynamic" as const,
    })),
    ...STATIC_LEADERBOARD.map((e) => ({ ...e, source: "seed" as const })),
  ];

  // Sort by points desc, dedupe by playerName+city keeping the higher
  const byKey = new Map<string, (typeof merged)[number]>();
  for (const m of merged) {
    const key = `${m.playerName}|${m.city}`;
    const prev = byKey.get(key);
    if (!prev || m.totalPoints > prev.totalPoints) byKey.set(key, m);
  }
  const sorted = [...byKey.values()]
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 20)
    .map((e, i) => ({ rank: i + 1, ...e }));

  return NextResponse.json({ ok: true, leaderboard: sorted });
}
