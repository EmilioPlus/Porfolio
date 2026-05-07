// ─── Portfolio Data API ───────────────────────────────────────────────────────
// GET /api/portfolio — Returns all portfolio data in a single response.
// Used by Client Components that cannot call the service layer directly.

import { NextResponse } from "next/server";
import { getAllPortfolioData } from "@/lib/portfolio-service";

export async function GET() {
  try {
    const data = await getAllPortfolioData();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("[API/PORTFOLIO ERROR]", error);
    return NextResponse.json(
      { error: "Error al obtener datos del portafolio" },
      { status: 500 }
    );
  }
}
