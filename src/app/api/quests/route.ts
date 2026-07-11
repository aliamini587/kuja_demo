import { NextRequest, NextResponse } from "next/server";
import { QUESTS as ALL, CITIES, CATEGORIES } from "@/lib/data";
import type { CityId, QuestCategory } from "@/lib/types";

// GET /api/quests?city=tehran&category=mystery&featured=1
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const city = searchParams.get("city") as CityId | null;
  const category = searchParams.get("category") as QuestCategory | null;
  const featured = searchParams.get("featured") === "1";

  let list = [...ALL];
  if (city) list = list.filter((q) => q.city === city);
  if (category) list = list.filter((q) => q.category === category);
  if (featured) list = list.filter((q) => q.isFeatured);

  return NextResponse.json({
    ok: true,
    count: list.length,
    cities: CITIES,
    categories: CATEGORIES,
    quests: list,
  });
}
