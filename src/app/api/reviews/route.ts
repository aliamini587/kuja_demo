import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { STATIC_REVIEWS } from "@/lib/data";

// GET /api/reviews?questId=...
export async function GET(req: NextRequest) {
  const questId = req.nextUrl.searchParams.get("questId");

  const dynamic = await db.review
    .findMany(questId ? { where: { questId }, orderBy: { createdAt: "desc" } } : { orderBy: { createdAt: "desc" } })
    .catch(() => []);

  const merged = [
    ...dynamic.map((r) => ({
      id: r.id,
      questId: r.questId,
      playerName: r.playerName,
      rating: r.rating,
      comment: r.comment,
      date: new Date(r.createdAt).toLocaleDateString("fa-IR"),
    })),
    ...(questId ? STATIC_REVIEWS.filter((r) => r.questId === questId) : STATIC_REVIEWS),
  ];

  return NextResponse.json({ ok: true, reviews: merged });
}

// POST /api/reviews
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { questId, playerName, rating, comment } = body ?? {};

    if (!questId || !playerName || !rating || !comment) {
      return NextResponse.json(
        { ok: false, error: "اطلاعات نظر ناقص است." },
        { status: 400 }
      );
    }

    const r = Number(rating);
    if (r < 1 || r > 5) {
      return NextResponse.json(
        { ok: false, error: "امتیاز باید بین ۱ تا ۵ باشد." },
        { status: 400 }
      );
    }

    const review = await db.review.create({
      data: {
        questId: String(questId),
        playerName: String(playerName).trim(),
        rating: r,
        comment: String(comment).trim(),
      },
    });

    return NextResponse.json({ ok: true, review });
  } catch (err) {
    console.error("review error", err);
    return NextResponse.json(
      { ok: false, error: "خطا در ثبت نظر." },
      { status: 500 }
    );
  }
}
