import { NextRequest, NextResponse } from "next/server";
import { ParcelInputSchema } from "@/lib/schemas";
import { computeSuitability } from "@/lib/suitability/score";

export const runtime = "nodejs";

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
    const suitabilityResult = computeSuitability(parseResult.data);
    return NextResponse.json(suitabilityResult, { status: 200 });
  } catch (err) {
    console.error("Failed to compute suitability:", err);
    return NextResponse.json(
      { error: "Failed to compute suitability score" },
      { status: 500 },
    );
  }
}
