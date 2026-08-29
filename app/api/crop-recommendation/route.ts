import { NextRequest, NextResponse } from "next/server";
import { ParcelInputSchema } from "@/lib/schemas";
import { computeCropRecommendations } from "@/lib/crop-recommendation/recommend";

export const runtime = "nodejs";

function parseLimitParam(request: NextRequest): number | undefined {
  const raw = request.nextUrl.searchParams.get("limit");
  if (raw === null) return undefined;

  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed <= 0) return undefined;

  return parsed;
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parseResult = ParcelInputSchema.safeParse(body);

  if (!parseResult.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parseResult.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  try {
    const limit = parseLimitParam(request);
    const response = computeCropRecommendations(parseResult.data, limit);
    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    console.error("Failed to compute crop recommendations:", err);
    return NextResponse.json(
      { error: "Failed to compute crop recommendations" },
      { status: 500 },
    );
  }
}
