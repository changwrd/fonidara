import { NextResponse } from "next/server";
import { getExposureSummary } from "@/lib/server-data"; // <-- Changed this line

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const wallet = searchParams.get("wallet");

  if (!wallet) {
    return NextResponse.json(
      { error: "Missing wallet param" },
      { status: 400 },
    );
  }

  const data = await getExposureSummary(wallet);
  return NextResponse.json(data);
}
